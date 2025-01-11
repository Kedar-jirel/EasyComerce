import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface PaymentState {
  paymentMethod: 'card' | 'cash' | null
  shippingInfo: {
    fullName: string
    address: string
    city: string
    country: string
    postalCode: string
  }
}

const initialState: PaymentState = {
  paymentMethod: null,
  shippingInfo: {
    fullName: '',
    address: '',
    city: '',
    country: '',
    postalCode: '',
  },
}

export const paymentsSlice = createSlice({
  name: 'payments',
  initialState,
  reducers: {
    setPaymentMethod: (state, action: PayloadAction<'card' | 'cash'>) => {
      state.paymentMethod = action.payload
    },
    setShippingInfo: (state, action: PayloadAction<PaymentState['shippingInfo']>) => {
      state.shippingInfo = action.payload
    },
  },
})

export const { setPaymentMethod, setShippingInfo } = paymentsSlice.actions

export default paymentsSlice.reducer

