import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getUser } from "../../utils/auth";
import "./User.css";

function User() {

    const [user, setUser] = useState(null);

    useEffect(() => {

        const loggedInUser = getUser();

        setUser(loggedInUser);

    }, []);

    if (!user) {

        return (
            <div className="user-loading">
                <h2>Please login to view your profile.</h2>

                <Link to="/login">
                    Go to Login
                </Link>
            </div>
        );

    }

    return (

        <div className="user-page">

            {/* Header */}

            <div className="user-header">

                <div className="user-avatar">
                    👤
                </div>

                <div>
                    <h1>
                        Welcome, {user.name || "User"}!
                    </h1>

                    <p>
                        Manage your account and preferences
                    </p>
                </div>

            </div>


            {/* Profile Card */}

            <div className="user-container">

                <div className="profile-card">

                    <h2>
                        Personal Information
                    </h2>

                    <div className="profile-row">

                        <span className="profile-label">
                            Name
                        </span>

                        <span className="profile-value">
                            {user.name || "Not available"}
                        </span>

                    </div>


                    <div className="profile-row">

                        <span className="profile-label">
                            Email
                        </span>

                        <span className="profile-value">
                            {user.email || "Not available"}
                        </span>

                    </div>


                    <div className="profile-row">

                        <span className="profile-label">
                            User ID
                        </span>

                        <span className="profile-value">
                            {user.userId || "Not available"}
                        </span>

                    </div>

                </div>


                {/* Account Options */}

                <div className="account-card">

                    <h2>
                        My Account
                    </h2>

                    <Link to="/cart" className="account-option">

                        🛒

                        <div>
                            <strong>
                                My Cart
                            </strong>

                            <p>
                                View your shopping cart
                            </p>
                        </div>

                        <span>
                            →
                        </span>

                    </Link>


                    <div className="account-option">

                        📦

                        <div>
                            <strong>
                                My Orders
                            </strong>

                            <p>
                                View your orders
                            </p>
                        </div>

                        <span>
                            →
                        </span>

                    </div>


                    <div className="account-option">

                        ❤️

                        <div>
                            <strong>
                                Wishlist
                            </strong>

                            <p>
                                View your saved products
                            </p>
                        </div>

                        <span>
                            →
                        </span>

                    </div>


                    <div className="account-option">

                        ⚙️

                        <div>
                            <strong>
                                Account Settings
                            </strong>

                            <p>
                                Manage your account
                            </p>
                        </div>

                        <span>
                            →
                        </span>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default User;