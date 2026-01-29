import React from 'react';
import {
  List,
  Datagrid,
  TextField,
  Show,
  useNotify,
  useRedirect,
  useRecordContext,
  RowClickFunction,
  FunctionField,
} from 'react-admin';
import PDFButton from './PDFButton';
import buildImageUrl from '../utils/image';
import './css/CartView.css';

const CustomPDFButton = () => {
  const record: any = useRecordContext();
  if (!record) return null;
  return <PDFButton />;
};

export const CartList = () => {
  const handleRowClick: RowClickFunction = (id, _resource, record) => {
    const rec: any = record || {};
    const cartId = rec?.cart?.cartId ?? rec?.cartId ?? id;
    if (cartId) localStorage.setItem('globalCartId', String(cartId));
    const email = rec?.email ?? rec?.user?.email ?? rec?.userEmail ?? rec?.customerEmail;
    if (email) localStorage.setItem('globalEmailCart', String(email));
    return 'show';
  };

  const CartIdCell = () => {
    const redirect = useRedirect();
    const rec: any = useRecordContext();
    if (!rec) return null;
    const cartId = rec?.cart?.cartId ?? rec?.cartId ?? rec?.id;
    const email = rec?.email ?? rec?.user?.email ?? rec?.userEmail ?? rec?.customerEmail;
    const onClick = (e: React.MouseEvent) => {
      e.stopPropagation();
      if (cartId) localStorage.setItem('globalCartId', String(cartId));
      if (email) localStorage.setItem('globalEmailCart', String(email));
      redirect(`/carts/${cartId}/show`);
    };
    return (
      <button style={{ background: 'none', border: 'none', color: '#1976d2', cursor: 'pointer', padding: 0 }} onClick={onClick}>
        {cartId}
      </button>
    );
  };

  const TotalPriceCell = () => {
    const rec: any = useRecordContext();
    if (!rec) return null;
    const direct = rec?.cart?.totalPrice ?? rec?.totalPrice;
    if (direct !== undefined && direct !== null) return <span>{direct}</span>;
    const srcList: any = rec?.products ?? rec?.items ?? rec?.cartItems ?? [];
    const products: any[] = Array.isArray(srcList)
      ? srcList.map((it: any) => (it?.product ? { ...it.product, quantity: it.quantity ?? it.product?.quantity } : it))
      : [];
    const total = products.reduce((sum: number, p: any) => sum + Number(p?.price || 0) * Number(p?.quantity || 0), 0);
    return <span>{total}</span>;
  };

  return (
    <List>
      <Datagrid rowClick={handleRowClick}>
        <FunctionField label="Cart ID" render={() => <CartIdCell />} />
        <FunctionField label="Total Price" render={() => <TotalPriceCell />} />
        <TextField source="email" label="Email" />
      </Datagrid>
    </List>
  );
};

export const CartShow = () => {
  const notify = useNotify();
  const redirect = useRedirect();

  const onError = (error: any) => {
    notify(`Could not load cart: ${error?.message || error}`, { type: 'error' });
    redirect('/carts');
  };

  return (
    <Show
      queryOptions={{
        meta: { email: localStorage.getItem('globalEmailCart') },
        onError,
      }}
    >
      <CustomCartView />
    </Show>
  );
};

const CustomCartView = () => {
  const record: any = useRecordContext();
  if (!record) return <div className="cart-loading">Loading...</div>;

  // Prefer items/cartItems as the true list of added items
  const srcList: any = (record as any).cartItems ?? (record as any).items ?? (record as any).products ?? [];
  const products: any[] = Array.isArray(srcList)
    ? srcList
        .map((it: any) => {
          // cartItems/items form: { product, quantity }
          if (it && it.product) {
            const p = it.product;
            return {
              ...p,
              quantity: it.quantity ?? p.quantity,
              price: p.price,
              discount: p.discount,
              specialPrice: p.specialPrice,
              category: p.category,
            };
          }
          // products array form
          return it;
        })
        // Only show entries that have been added (quantity > 0)
        .filter((p: any) => Number(p?.quantity || 0) > 0)
    : [];

  return (
    <div className="cart-container">
      <div className="cart-header">
        <h2 className="cart-title">Cart #{record.cartId ?? record.id}</h2>
        <div className="cart-actions">
          <button
            className="print-button"
            onClick={() => window.print()}
            aria-label="Print"
          >
            PRINT
          </button>
          <CustomPDFButton />
        </div>
      </div>

      <div className="cart-meta">
        <div className="meta-item">
          <div className="meta-label">Cart ID</div>
          <div className="meta-value">{record.cartId ?? record.id}</div>
        </div>
        <div className="meta-item">
          <div className="meta-label">Total Price</div>
          <div className="meta-value">{record.totalPrice}</div>
        </div>
      </div>

      <div className="cart-products">
        <table className="cart-table">
          <thead>
            <tr>
              <th />
              <th>Product</th>
              <th>Image</th>
              <th>Description</th>
              <th>Quantity</th>
              <th>Price</th>
              <th>Discount</th>
              <th>Special Price</th>
              <th>Category</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.productId ?? p.id}>
                <td>
                  <input type="checkbox" />
                </td>
                <td className="product-name">
                  <div className="product-title">{p.productName}</div>
                </td>
                <td className="product-image">
                  {p.image ? (
                    <img src={buildImageUrl(p.image)} alt={p.productName} />
                  ) : (
                    <div className="no-image">No Image</div>
                  )}
                </td>
                <td className="product-desc">{p.description}</td>
                <td className="product-qty">{p.quantity ?? 0}</td>
                <td className="product-price">{p.price}</td>
                <td className="product-discount">{p.discount}</td>
                <td className="product-special">{p.specialPrice}</td>
                <td className="product-cat">{p.category?.categoryName ?? p.categoryName}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CartShow;
