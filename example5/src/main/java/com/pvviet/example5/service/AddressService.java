package com.pvviet.example5.service;

import java.util.List;

import com.pvviet.example5.entity.Address;
import com.pvviet.example5.payloads.AddressDTO;

public interface AddressService {
    AddressDTO createAddress(AddressDTO addressDTO);
    List<AddressDTO> getAddresses();
    AddressDTO getAddress(long addressId);
    AddressDTO updateAddress(long addressId, Address address);
    String deleteAddress(long addressId);
}