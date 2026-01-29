package com.pvviet.example5.service.Impl;

import java.util.List;
import java.util.stream.Collectors;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.pvviet.example5.entity.Address;
import com.pvviet.example5.entity.User;
import com.pvviet.example5.exceptions.APIException;
import com.pvviet.example5.exceptions.ResourceNotFoundException;
import com.pvviet.example5.payloads.AddressDTO;
import com.pvviet.example5.repository.AddressRepo;
import com.pvviet.example5.repository.UserRepo;
import com.pvviet.example5.service.AddressService;

import jakarta.transaction.Transactional;

@Transactional
@Service
public class AddressServiceImpl implements AddressService {

    @Autowired
    private AddressRepo addressRepo;

    @Autowired
    private UserRepo userRepo;

    @Autowired
    private ModelMapper modelMapper;

    @Override
    public AddressDTO createAddress(AddressDTO addressDTO) {
        String country = addressDTO.getCountry();
        String state = addressDTO.getState();
        String city = addressDTO.getCity();
        String pincode = addressDTO.getPincode();
        String street = addressDTO.getStreet();
        String buildingName = addressDTO.getBuildingName();

        Address addressFromDB = addressRepo.findByCountryAndStateAndCityAndPincodeAndStreetAndBuildingName(
                country, state, city, pincode, street, buildingName);

        if (addressFromDB != null) {
            throw new APIException("Address already exists with addressId: " + addressFromDB.getAddressId());
        }

        Address address = modelMapper.map(addressDTO, Address.class);
        Address savedAddress = addressRepo.save(address);

        return modelMapper.map(savedAddress, AddressDTO.class);
    }

    @Override
    public List<AddressDTO> getAddresses() {
        List<Address> addresses = addressRepo.findAll();
        List<AddressDTO> addressDTOs = addresses.stream()
                .map(address -> modelMapper.map(address, AddressDTO.class))
                .collect(Collectors.toList());
        return addressDTOs;
    }

    @Override
    public AddressDTO getAddress(long addressId) {
        Address address = addressRepo.findById(addressId)
                .orElseThrow(() -> new ResourceNotFoundException("Address", "addressId", addressId));
        return modelMapper.map(address, AddressDTO.class);
    }

    // @Override
    // public AddressDTO updateAddress(long addressId, Address address) {
    // Address addressFromDB =
    // addressRepo.findByCountryAndStateAndCityAndPincodeAndStreetAndBuildingName(
    // address.getCountry(), address.getState(), address.getCity(),
    // address.getPincode(), address.getStreet(), address.getBuildingName());

    // if (addressFromDB == null) {
    // addressFromDB = addressRepo.findById(addressId)
    // .orElseThrow(() -> new ResourceNotFoundException("Address", "addressId",
    // addressId));

    // addressFromDB.setCountry(address.getCountry());
    // addressFromDB.setState(address.getState());
    // addressFromDB.setCity(address.getCity());
    // addressFromDB.setPincode(address.getPincode());
    // addressFromDB.setStreet(address.getStreet());
    // addressFromDB.setBuildingName(address.getBuildingName());

    // Address updatedAddress = addressRepo.save(addressFromDB);
    // return modelMapper.map(updatedAddress, AddressDTO.class);
    // } else {
    // List<User> users = userRepo.findByAddress(addressId);
    // users.forEach(user -> {
    // user.getAddresses().remove(addressFromDB);
    // user.getAddresses().add(addressFromDB);
    // userRepo.save(user);
    // });
    // addressRepo.deleteById(addressId);
    // return modelMapper.map(addressFromDB, AddressDTO.class);
    // }
    // }

    @Override
    public AddressDTO updateAddress(long addressId, Address address) {
        Address addressFromDB = addressRepo.findByCountryAndStateAndCityAndPincodeAndStreetAndBuildingName(
                address.getCountry(), address.getState(), address.getCity(),
                address.getPincode(), address.getStreet(), address.getBuildingName());

        if (addressFromDB == null) {
            addressFromDB = addressRepo.findById(addressId)
                    .orElseThrow(() -> new ResourceNotFoundException("Address", "addressId", addressId));
        }

        addressFromDB.setCountry(address.getCountry());
        addressFromDB.setState(address.getState());
        addressFromDB.setCity(address.getCity());
        addressFromDB.setPincode(address.getPincode());
        addressFromDB.setStreet(address.getStreet());
        addressFromDB.setBuildingName(address.getBuildingName());

        Address updatedAddress = addressRepo.save(addressFromDB);
        return modelMapper.map(updatedAddress, AddressDTO.class);
    }

    @Override
    public String deleteAddress(long addressId) {
        Address address = addressRepo.findById(addressId)
                .orElseThrow(() -> new ResourceNotFoundException("Address", "addressId", addressId));

        List<User> users = userRepo.findByAddress(addressId);
        users.forEach(user -> user.getAddresses().remove(address));
        addressRepo.deleteById(addressId);

        return "Address with addressId: " + addressId + " deleted successfully !!!";
    }

}