package com.klef.customer.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.klef.customer.entity.Customer;

public interface CustomerRepository extends JpaRepository<Customer, Long> {
}
