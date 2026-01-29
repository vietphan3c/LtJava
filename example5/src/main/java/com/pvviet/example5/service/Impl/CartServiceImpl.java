package com.pvviet.example5.service.Impl;

import java.util.List;
import java.util.stream.Collectors;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.pvviet.example5.entity.Cart;
import com.pvviet.example5.entity.CartItem;
import com.pvviet.example5.entity.Product;
import com.pvviet.example5.exceptions.APIException;
import com.pvviet.example5.exceptions.ResourceNotFoundException;
import com.pvviet.example5.payloads.CartDTO;
import com.pvviet.example5.payloads.CartItemDTO;
import com.pvviet.example5.repository.CartItemRepo;
import com.pvviet.example5.repository.CartRepo;
import com.pvviet.example5.repository.ProductRepo;
import com.pvviet.example5.repository.UserRepo;
import com.pvviet.example5.service.CartService;
import jakarta.transaction.Transactional;

@Transactional
@Service
public class CartServiceImpl implements CartService {

    @Autowired
    private CartRepo cartRepo;
    @Autowired
    private UserRepo userRepo;
    @Autowired
    private ProductRepo productRepo;
    @Autowired
    private CartItemRepo cartItemRepo;
    @Autowired
    private ModelMapper modelMapper;

    @Override
    public CartDTO addProductToCart(Long cartId, Long productId, Integer quantity) {
        Cart cart = cartRepo.findById(cartId)
                .orElseThrow(() -> new ResourceNotFoundException("Cart", "cartId", cartId));
        Product product = productRepo.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product", "productId", productId));
        if (product.getQuantity() < quantity)
            throw new APIException("Sản phẩm '" + product.getProductName() + "' không đủ hàng trong kho!");
        CartItem cartItem = cartItemRepo.findCartItemByProductIdAndCartId(cartId, productId);
        if (cartItem != null) cartItem.setQuantity(cartItem.getQuantity() + quantity);
        else {
            cartItem = new CartItem();
            cartItem.setCart(cart);
            cartItem.setProduct(product);
            cartItem.setQuantity(quantity);
            cartItem.setDiscount(product.getDiscount());
            cartItem.setProductPrice(product.getSpecialPrice());
        }
        cartItem = cartItemRepo.save(cartItem);
        if (!cart.getCartItems().contains(cartItem)) cart.getCartItems().add(cartItem);
        product.setQuantity(product.getQuantity() - quantity);
        productRepo.save(product);
        cart.setTotalPrice(cart.getCartItems().stream()
                .mapToDouble(i -> i.getProductPrice() * i.getQuantity()).sum());
        cartRepo.save(cart);
        CartDTO cartDTO = modelMapper.map(cart, CartDTO.class);
        cartDTO.setCartItems(cart.getCartItems().stream()
                .map(item -> modelMapper.map(item, CartItemDTO.class)).collect(Collectors.toList()));
        return cartDTO;
    }

    @Override
    public List<CartDTO> getAllCarts() {
        List<Cart> carts = cartRepo.findAll();
        if (carts.isEmpty()) throw new APIException("Không có giỏ hàng nào.");
        return carts.stream().map(cart -> {
            CartDTO dto = modelMapper.map(cart, CartDTO.class);
            dto.setCartItems(cart.getCartItems().stream()
                    .map(item -> modelMapper.map(item, CartItemDTO.class)).collect(Collectors.toList()));
            return dto;
        }).collect(Collectors.toList());
    }

    @Override
    public List<CartDTO> getCartsByUserEmail(String email) {
        var user = userRepo.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User", "email", email));
        List<Cart> carts = cartRepo.findByUser(user);
        return carts.stream().map(cart -> {
            CartDTO dto = modelMapper.map(cart, CartDTO.class);
            dto.setCartItems(cart.getCartItems().stream()
                    .map(item -> modelMapper.map(item, CartItemDTO.class)).collect(Collectors.toList()));
            return dto;
        }).collect(Collectors.toList());
    }

    @Override
    public CartDTO getCart(String emailId, Long cartId) {
        Cart cart = cartRepo.findCartByEmailAndCartId(emailId, cartId);
        if (cart == null) throw new ResourceNotFoundException("Cart", "cartId", cartId);
        CartDTO dto = modelMapper.map(cart, CartDTO.class);
        dto.setCartItems(cart.getCartItems().stream()
                .map(item -> modelMapper.map(item, CartItemDTO.class)).collect(Collectors.toList()));
        return dto;
    }

    @Override
    public CartDTO getCartById(Long cartId) {
        Cart cart = cartRepo.findById(cartId)
                .orElseThrow(() -> new ResourceNotFoundException("Cart", "cartId", cartId));
        CartDTO dto = modelMapper.map(cart, CartDTO.class);
        dto.setCartItems(cart.getCartItems().stream()
                .map(item -> modelMapper.map(item, CartItemDTO.class)).collect(Collectors.toList()));
        return dto;
    }

    @Override
    public CartDTO updateProductQuantityInCart(Long cartId, Long productId, Integer quantity) {
        Cart cart = cartRepo.findById(cartId)
                .orElseThrow(() -> new ResourceNotFoundException("Cart", "cartId", cartId));
        CartItem cartItem = cartItemRepo.findCartItemByProductIdAndCartId(cartId, productId);
        if (cartItem == null) throw new APIException("Sản phẩm không tồn tại trong giỏ!");
        Product product = cartItem.getProduct();
        if (product.getQuantity() + cartItem.getQuantity() < quantity)
            throw new APIException("Không đủ hàng trong kho!");
        int diff = quantity - cartItem.getQuantity();
        product.setQuantity(product.getQuantity() - diff);
        cartItem.setQuantity(quantity);
        cartItemRepo.save(cartItem);
        productRepo.save(product);
        cart.setTotalPrice(cart.getCartItems().stream()
                .mapToDouble(i -> i.getProductPrice() * i.getQuantity()).sum());
        cartRepo.save(cart);
        CartDTO dto = modelMapper.map(cart, CartDTO.class);
        dto.setCartItems(cart.getCartItems().stream()
                .map(item -> modelMapper.map(item, CartItemDTO.class)).collect(Collectors.toList()));
        return dto;
    }

    @Override
    public void updateProductInCarts(Long cartId, Long productId) {
        Cart cart = cartRepo.findById(cartId)
                .orElseThrow(() -> new ResourceNotFoundException("Cart", "cartId", cartId));
        CartItem cartItem = cartItemRepo.findCartItemByProductIdAndCartId(cartId, productId);
        if (cartItem == null) return;
        Product latestProduct = productRepo.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product", "productId", productId));
        cartItem.setDiscount(latestProduct.getDiscount());
        cartItem.setProductPrice(latestProduct.getSpecialPrice());
        cartItemRepo.save(cartItem);
        cartRepo.save(cart);
    }

    @Override
public CartDTO deleteProductFromCart(Long cartId, Long productId) {
    Cart cart = cartRepo.findById(cartId)
            .orElseThrow(() -> new ResourceNotFoundException("Cart", "cartId", cartId));

    CartItem cartItem = cartItemRepo.findCartItemByProductIdAndCartId(cartId, productId);
    if (cartItem == null)
        throw new ResourceNotFoundException("Product", "productId", productId);

    Product product = cartItem.getProduct();
    product.setQuantity(product.getQuantity() + cartItem.getQuantity());
    productRepo.save(product);

    // Xóa sản phẩm khỏi giỏ
    cart.getCartItems().remove(cartItem);
    cartItemRepo.delete(cartItem);

    // Cập nhật tổng giá
    double total = cart.getCartItems().stream()
            .mapToDouble(i -> i.getProductPrice() * i.getQuantity())
            .sum();
    cart.setTotalPrice(total);

    cartRepo.save(cart);

    // Chuyển sang DTO và trả về (đảm bảo cartItems được map đầy đủ)
    CartDTO dto = modelMapper.map(cart, CartDTO.class);
    dto.setCartItems(cart.getCartItems().stream()
            .map(item -> modelMapper.map(item, CartItemDTO.class))
            .collect(java.util.stream.Collectors.toList()));
    return dto;
}


    @Override
    public long countCartItems(Long cartId) {
        Cart cart = cartRepo.findById(cartId)
                .orElseThrow(() -> new ResourceNotFoundException("Cart", "cartId", cartId));
        return cart.getCartItems().stream().mapToLong(item -> item.getQuantity()).sum();
    }

    @Override
    public CartDTO getCartByUser(String email, Long cartId) {
        return getCart(email, cartId);
    }
}
