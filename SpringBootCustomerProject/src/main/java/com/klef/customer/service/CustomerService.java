package com.klef.customer.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.klef.customer.entity.Customer;
import com.klef.customer.repository.CustomerRepository;

@Service
public class CustomerService {

    @Autowired
    private CustomerRepository customerRepository;

    // CREATE
    public Customer saveCustomer(Customer customer) {
        return customerRepository.save(customer);
    }

    // READ all
    public List<Customer> getAllCustomers() {
        return customerRepository.findAll();
    }

    // READ single
    public Customer getCustomerById(Long id) {
        return customerRepository.findById(id).orElse(null);
    }

    // UPDATE
    public Customer updateCustomer(Long id, Customer updatedCustomer) {
        Optional<Customer> optionalCustomer = customerRepository.findById(id);

        if (optionalCustomer.isPresent()) {
            Customer existing = optionalCustomer.get();
            existing.setName(updatedCustomer.getName());
            existing.setEmail(updatedCustomer.getEmail());
            existing.setPhone(updatedCustomer.getPhone());
            return customerRepository.save(existing);
        } else {
            return null; // or throw exception
        }
    }

    // DELETE
    public void deleteCustomer(Long id) {
        customerRepository.deleteById(id);
    }
}
