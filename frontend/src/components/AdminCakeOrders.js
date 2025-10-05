import React, { useEffect, useState } from "react";
import axios from "axios";
import "../assets/css/AdminDash.css";
export default function AdminCakeOrders(){

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(()=>{
        axios.get("http://localhost:8070/api/cakeDesign").then((res)=>{
            setOrders(res.data);
            setLoading(false);
        }).catch((err)=>{
            console.error("Error fetching data:", err);
            setLoading(false);
        });
    }, []);

    return(
        <div>
            <h2 className="text-dark fw-bold" style={{marginTop: 50}}>Cake Design Orders</h2>
            {loading ? (
                <p>Loading Orders...</p>
            ): orders.length === 0 ? (
                <p>No orders available</p>
            ):(
                <table className="table" style={{padding: "10px"}}>
                    <thead >
                        <tr >
                            <th className="text-light">Name</th>
                            <th className="text-light">Size</th>
                            <th className="text-light">Flavour</th>
                            <th className="text-light">Type</th>
                            <th className="text-light">Occasion</th>
                            <th className="text-light">Price</th>
                            <th className="text-light">User</th>
                            <th className="text-light">Date</th>
                        </tr>
                    </thead>
                    <tbody >
                        {orders.map((order)=>(
                            <tr key={order._id}>
                                <td className="text-info">{order.name}</td>
                                <td className="text-secondary">{order.size}</td>
                                <td className="text-secondary">{order.flavour}</td>
                                <td className="text-secondary">{order.type}</td>
                                <td className="text-secondary">{order.occasion}</td>
                                <td className="text-success">RS {order.price}</td>
                                <td className="text-primary">{order.user?.name}</td>
                                <td className="text-muted">{new Date(order.createdAt).toLocaleDateString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}