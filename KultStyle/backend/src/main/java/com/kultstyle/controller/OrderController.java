package com.kultstyle.controller;

import com.kultstyle.entity.*;
import com.kultstyle.repository.*;
import jakarta.servlet.http.HttpSession;
import java.util.*;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import com.kultstyle.service.OrderService;

@RestController
@RequestMapping("/api/orders")
public class OrderController {
    private final OrderRepository orders;
    private final OrderItemRepository items;
    private final PaymentRepository payments;
    private final ProductRepository products;
    private final OrderService orderService;

    public OrderController(OrderRepository orders, OrderItemRepository items, PaymentRepository payments,
                           ProductRepository products, OrderService orderService) {
        this.orders = orders;
        this.items = items;
        this.payments = payments;
        this.products = products;
        this.orderService = orderService;
    }

    public record PlaceOrder(String paymentMethod) {}
    public record Line(Integer quantity, Double price, Product product) {}
    public record Details(Order order, Payment payment, List<Line> items) {}

    @PostMapping
    public Order place(@RequestBody PlaceOrder body, HttpSession session) {
        return orderService.place(Session.user(session).getUserId(), body.paymentMethod());
    }

    @GetMapping
    public List<Order> mine(HttpSession session) {
        return orders.findByUserIdOrderByOrderDateDesc(Session.user(session).getUserId());
    }

    @GetMapping("/{id}")
    public Details details(@PathVariable Integer id, HttpSession session) {
        Integer userId = Session.user(session).getUserId();
        Order order = orders.findById(id).filter(o -> o.getUserId().equals(userId))
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
        List<Line> lines = items.findByOrderId(id).stream()
                .map(i -> new Line(i.getQuantity(), i.getPrice(),
                        products.findById(i.getProductId()).orElseThrow()))
                .toList();
        return new Details(order, payments.findByOrderId(id).orElse(null), lines);
    }
}
