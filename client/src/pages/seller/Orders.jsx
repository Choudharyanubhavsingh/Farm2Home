import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useAppContext } from '../../context/AppContext'
import { assets } from '../../assets/assets'

const api = axios.create({
  baseURL: 'http://localhost:4000',
  withCredentials: true,
})

const Orders = () => {
  const { currency } = useAppContext()
  const [orders, setOrders] = useState([])

  const fetchOrders = async () => {
    try {
      const { data } = await api.get('/api/order/user')
      if (data.success) {
        setOrders(data.orders)
      }
    } catch (err) {
      console.log('Order fetch error:', err)
    }
  }

  useEffect(() => {
    fetchOrders()
  }, [])

  return (
    <div className="no-scrollbar flex-1 h-[95vh] overflow-y-scroll flex flex-col">
      <div className="md:p-10 p-4 space-y-4">
        <h2 className="text-lg font-medium">My Orders</h2>

        {orders.length === 0 && <p>No orders found</p>}

        {orders.map((order) => (
          <div key={order._id} className="flex flex-col md:flex-row gap-5 justify-between p-5 border rounded-md">

            <div className="flex gap-4">
              <img className="w-12 h-12" src={assets.box_icon} />
              <div>
                {order.items.map((item, i) => (
                  <p key={i}>
                    {item.product?.name} × {item.quantity}
                  </p>
                ))}
              </div>
            </div>

            <div className="text-sm">
              <p>{order.address?.street}, {order.address?.city}</p>
              <p>{order.address?.state}, {order.address?.country}</p>
              <p>{order.address?.phone}</p>
            </div>

            <p className="font-medium">{currency}{order.amount}</p>

            <div className="text-sm">
              <p>Method: {order.paymentType}</p>
              <p>Date: {new Date(order.createdAt).toLocaleDateString()}</p>
              <p>Payment: {order.isPaid ? "Paid" : "Pending"}</p>
            </div>

          </div>
        ))}
      </div>
    </div>
  )
}

export default Orders
