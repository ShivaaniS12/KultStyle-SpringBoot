package com.kultstyle.controller;

import com.kultstyle.entity.*;
import com.kultstyle.repository.*;
import jakarta.servlet.http.HttpSession;
import java.util.*;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

/** Cart and wishlist. */
@RestController
@RequestMapping("/api")
public class ShoppingController {
    private final CartRepository cart;
    private final WishlistRepository wishlist;
    private final ProductRepository products;

    public ShoppingController(CartRepository cart, WishlistRepository wishlist, ProductRepository products) {
        this.cart = cart;
        this.wishlist = wishlist;
        this.products = products;
    }

    public record CartLine(Integer cartId, Integer quantity, Product product) {}
    public record WishLine(Integer wishlistId, Product product) {}

    @GetMapping("/cart")
    public List<CartLine> cart(HttpSession session) {
        return cart.findByUserId(Session.user(session).getUserId()).stream()
                .map(c -> new CartLine(c.getCartId(), c.getQuantity(),
                        products.findById(c.getProductId()).orElseThrow()))
                .toList();
    }

    @PostMapping("/cart/{productId}")
    public void addToCart(@PathVariable Integer productId, HttpSession session) {
        Integer userId = Session.user(session).getUserId();
        Cart item = cart.findByUserIdAndProductId(userId, productId).orElseGet(() -> {
            Cart c = new Cart();
            c.setUserId(userId);
            c.setProductId(productId);
            c.setQuantity(0);
            return c;
        });
        item.setQuantity(item.getQuantity() + 1);
        cart.save(item);
    }

    @PutMapping("/cart/{cartId}")
    public void update(@PathVariable Integer cartId, @RequestParam int quantity, HttpSession session) {
        Cart item = ownCartItem(cartId, session);
        if (quantity > 0) {
            item.setQuantity(quantity);
            cart.save(item);
        }
    }

    @DeleteMapping("/cart/{cartId}")
    public void remove(@PathVariable Integer cartId, HttpSession session) {
        cart.delete(ownCartItem(cartId, session));
    }

    private Cart ownCartItem(Integer cartId, HttpSession session) {
        Integer userId = Session.user(session).getUserId();
        return cart.findById(cartId).filter(c -> c.getUserId().equals(userId))
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
    }

    @GetMapping("/wishlist")
    public List<WishLine> wishlist(HttpSession session) {
        return wishlist.findByUserId(Session.user(session).getUserId()).stream()
                .map(w -> new WishLine(w.getWishlistId(), products.findById(w.getProductId()).orElseThrow()))
                .toList();
    }

    @PostMapping("/wishlist/{productId}")
    public void addToWishlist(@PathVariable Integer productId, HttpSession session) {
        Integer userId = Session.user(session).getUserId();
        if (!wishlist.existsByUserIdAndProductId(userId, productId)) {
            Wishlist w = new Wishlist();
            w.setUserId(userId);
            w.setProductId(productId);
            wishlist.save(w);
        }
    }

    @DeleteMapping("/wishlist/{wishlistId}")
    public void removeWish(@PathVariable Integer wishlistId, HttpSession session) {
        Integer userId = Session.user(session).getUserId();
        wishlist.findById(wishlistId).filter(w -> w.getUserId().equals(userId)).ifPresent(wishlist::delete);
    }
}
