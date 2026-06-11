import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name: 'cart',
    initialState: {
        items: [],
        totalQuantity: 0,
        sub_total : 0,
        discounts: 0,
        final_total: 0,
        tax: 0,
        tip:0
    },
    reducers: {
        addItemToCart(state, action) {
            const newItem = action.payload;
            console.log("newItem---in slice",newItem)
            const existingItem = state.items.find(item => item.id === newItem.id);
            state.totalQuantity++;
            if (!existingItem) {
                state.items.push({ id: newItem.id, price: newItem.price, quantity: 1, sub_total: newItem.price, type :newItem.type,  title: newItem.title })
            } else {
                existingItem.quantity++;
                existingItem.sub_total = existingItem.sub_total + newItem.price;
            }
        },
        updateTaxAndFinalPrice(state, action) {
            console.log("action---",action)
            const newItem = action.payload;
            state.discounts = newItem.discounts;
            state.final_total = newItem.final_total;
            state.tax = newItem.tax;
        },
        removeItemToCart(state, action) {
            const id = action.payload;
            const existingItem = state.items.find(item => item.id === id);
            state.totalQuantity--;
            if (existingItem.quantity === 1) {
                state.items = state.items.filter(item => item.id != id);
            } else {
                existingItem.quantity--;
                existingItem.sub_total = existingItem.sub_total - existingItem.price;
            }

        },

    }
})

export const cartActions = cartSlice.actions;
export default cartSlice;