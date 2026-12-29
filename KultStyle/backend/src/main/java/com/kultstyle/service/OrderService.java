package com.kultstyle.service;

import com.kultstyle.entity.*;
import com.kultstyle.repository.*;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
public class OrderService {
    private final CartRepository cart;
    private final ProductRepository products;
    private final OrderRepository orders;
    private final OrderItemRepository items;
    private final PaymentRepository payments;

    public OrderService(CartRepository cart, ProductRepository products, OrderRepository orders,
                        OrderItemRepository items, PaymentRepository payments) {
        this.cart = cart;
        this.products = products;
        this.orders = orders;
        this.items = items;
        this.payments = payments;
    }

    /** All steps succeed together or are all rolled back. */
    @Transactional
    public Order place(Integer userId, String paymentMethod) {
        List<Cart> lines = cart.findByUserId(userId);
        if (lines.isEmpty()) throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Cart is empty");

        Order order = new Order();
        order.setUserId(userId);
        order.setOrderStatus("Placed");
        order.setTotalAmount(lines.stream()
                .mapToDouble(c -> c.getQuantity() * products.findById(c.getProductId()).orElseThrow().getPrice())
                .sum());
        orders.save(order);

        for (Cart line : lines) {
            Product product = products.findById(line.getProductId()).orElseThrow();
            OrderItem item = new OrderItem();
            item.setOrderId(order.getOrderId());
            item.setProductId(product.getProductId());
            item.setQuantity(line.getQuantity());
            item.setPrice(product.getPrice());
            items.save(item);
            product.setStockQuantity(product.getStockQuantity() - line.getQuantity());
        }

        Payment payment = new Payment();
        payment.setOrderId(order.getOrderId());
        payment.setPaymentMethod(paymentMethod);
        payment.setPaymentStatus("COD".equals(paymentMethod) ? "Pending" : "Paid");
        payments.save(payment);

        cart.deleteAll(lines);
        return order;
    }
}
