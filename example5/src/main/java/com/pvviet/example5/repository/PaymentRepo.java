package com.pvviet.example5.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.pvviet.example5.entity.Payment;

@Repository
public interface PaymentRepo extends JpaRepository<Payment, Long>{

}