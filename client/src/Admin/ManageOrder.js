
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import moment from "moment";
import { Button, Input } from "reactstrap";
import { getOrders, updateOrder, deleteOrder } from "../Feature/OrderSlice";

const ManageOrder = () => {
    const dispatch = useDispatch();
    const orders = useSelector((state) => state.orders.orders);

    useEffect(() => {
        dispatch(getOrders());
    }, [dispatch]);

    const handleUpdate = (id, status) => {
        dispatch(updateOrder({ id, status }));
    };

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this order?")) {
            dispatch(deleteOrder(id));
        }
    };

    return (
        <div className="container mt-4">
            <h2 className="text-center mb-4">Customer Orders</h2>

            <div>
                <table className="table table-bordered table-striped text-center">
                    <thead>
                        <tr>
                            <th>Customer</th>
                            <th>Email</th>
                            <th>Location</th>
                            <th>Purchased Products</th>
                            <th>Total (OMR)</th>
                            <th>Purchase Date & Time</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {orders.map((order) => (
                            <tr key={order._id}>
                                <td>{order.customerName}</td>

                                <td>{order.email}</td>

                                <td>
                                    {order.location?.region}, {order.location?.country}
                                </td>

                                <td>
                                    {order.products.map((product, index) => (
                                        <div key={index}>
                                            {product.title}
                                            <br />
                                            {Number(product.price).toFixed(3)} OMR
                                            <br />
                                            Quantity: {product.quantity}
                                        </div>
                                    ))}
                                </td>

                                <td>
                                    {Number(order.total).toFixed(3)} OMR
                                </td>

                                <td>
                                    {moment(order.orderDate).format(
                                        "DD/MM/YYYY hh:mm A"
                                    )}
                                </td>

                                <td>
                                    <Input
                                        type="select"
                                        value={order.status}
                                        onChange={(e) =>
                                            handleUpdate(order._id, e.target.value)
                                        }
                                    >
                                        <option value="Pending">Pending</option>
                                        <option value="Processing">Processing</option>
                                        <option value="Shipped">Shipped</option>
                                        <option value="Delivered">Delivered</option>
                                    </Input>
                                </td>

                                <td>
                                    <Button
                                        color="danger"
                                        size="sm"
                                        onClick={() => handleDelete(order._id)}
                                    >
                                        Delete
                                    </Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ManageOrder;
