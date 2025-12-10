import React, { useState, useEffect, useRef } from "react";
import { FiMoon } from "react-icons/fi";
import { CiLight } from "react-icons/ci";
import { auth, provider, signInWithPopup } from "../firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import styles from "./home.module.css";
import { motion, useScroll, useTransform } from "framer-motion";
import './HomePage.css';

const images = [
  'https://images.unsplash.com/photo-1620121692029-d088224ddc74?w=800&q=80',
  'https://images.unsplash.com/photo-1618172193622-ae2d025f4032?w=800&q=80',
  'https://images.unsplash.com/photo-1618172193622-ae2d025f4032?w=800&q=80',
  'https://images.unsplash.com/photo-1620121692029-d088224ddc74?w=800&q=80',
  'https://images.unsplash.com/photo-1618172193622-ae2d025f4032?w=800&q=80',
  'https://images.unsplash.com/photo-1620121692029-d088224ddc74?w=800&q=80',
  'https://images.unsplash.com/photo-1618172193622-ae2d025f4032?w=800&q=80',
  'https://images.unsplash.com/photo-1618172193622-ae2d025f4032?w=800&q=80',
  'https://images.unsplash.com/photo-1620121692029-d088224ddc74?w=800&q=80',
  'https://images.unsplash.com/photo-1618172193622-ae2d025f4032?w=800&q=80',
  'https://images.unsplash.com/photo-1620121692029-d088224ddc74?w=800&q=80',
  'https://images.unsplash.com/photo-1618172193622-ae2d025f4032?w=800&q=80',
  'https://images.unsplash.com/photo-1618172193622-ae2d025f4032?w=800&q=80',
  'https://images.unsplash.com/photo-1620121692029-d088224ddc74?w=800&q=80',
  'https://images.unsplash.com/photo-1618172193622-ae2d025f4032?w=800&q=80',
  'https://images.unsplash.com/photo-1620121692029-d088224ddc74?w=800&q=80',
];



export default function Home() {
    const [showModal, setShowModal] = useState(false);
    const modalRef = useRef(null);
    const [user, setUser] = useState(null);
    const [showDropdown, setShowDropdown] = useState(false);
    const dropdownRef = useRef(null);
    const sectionRef = useRef(null);
    const [visible, setVisible] = useState(false);
    const targetRef = useRef(null);
    const { scrollYProgress } = useScroll();
    const [mode, setMode] = useState(() => {
        return localStorage.getItem("mode") || "light";
    });


    const scale = useTransform(scrollYProgress, [0, 1], [1, 3]);
    const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-83.33%"]);


    // Prevent background scroll when modal is open
    useEffect(() => {
        document.body.style.overflow = showModal ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [showModal]);

    // Close on ESC
    useEffect(() => {
        function onKey(e) {
            if (e.key === "Escape") setShowModal(false);
        }
        if (showModal) window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [showModal]);

    // Close when clicking outside modal content
    function onOverlayClick(e) {
        if (modalRef.current && !modalRef.current.contains(e.target)) {
            setShowModal(false);
        }
    }


    function handleContinueWithGoogle() {
        signInWithPopup(auth, provider)
            .then((result) => {

                console.log("SUCCESS:", result.user);

                setUser(result.user);

                const userData = {
                    uid: result.user.uid,
                    name: result.user.displayName,
                    email: result.user.email,
                    photo: result.user.photoURL,
                };

                fetch("http://localhost:5000/save-user", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(userData),
                })
                    .then((res) => res.json())
                    .then((data) => {
                        console.log("Saved to DB:", data);
                    })
                    .catch((error) => {
                        console.log("DB Error:", error);
                    });

                // 4️⃣ Close the modal
                setShowModal(false);
            })
            .catch((error) => {
                console.log("ERROR:", error);
                alert("Login failed!");
            });
    }
    useEffect(() => {
        // Listen for auth state changes
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            if (currentUser) {
                setUser(currentUser); // user is logged in
            } else {
                setUser(null); // user is logged out
            }
        });

        return () => unsubscribe(); // cleanup listener on unmount
    }, []);

    // Keep user logged in on page refresh
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser || null);
        });
        return () => unsubscribe();
    }, []);

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setShowDropdown(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                }
            },
            { threshold: 0.3 }
        );

        if (sectionRef.current) observer.observe(sectionRef.current);

        return () => {
            if (sectionRef.current) observer.unobserve(sectionRef.current);
        };
    }, []);

    function handleLogout() {
        signOut(auth)
            .then(() => {
                setUser(null);
                setShowDropdown(false);
            })
            .catch((error) => console.error("Logout Error:", error));
    }
    useEffect(() => {
        if (mode === "dark") {
            document.documentElement.classList.add("dark");
        } else {
            document.documentElement.classList.remove("dark");
        }
    }, [mode]);

    const handleToggleClick = () => {
        const newMode = mode === "light" ? "dark" : "light";
        setMode(newMode);
        localStorage.setItem("mode", newMode);
    };
    return (
        <>
            <nav className="w-full flex items-center justify-between px-24 py-4 bg-white">
                {/* Logo */}
                <div className={`${styles.logo} flex items-center gap-1 text-2xl font-semibold`}>
                    <img src="/src/assets/logo.svg" alt="unmiss logo" />
                </div>

                {/* Links */}
                <ul className="flex items-center gap-14 text-gray-800 font-medium">
                    <li className="cursor-pointer hover:text-lime-600 transition">
                        <a href="/pricing">Pricing</a>
                    </li>
                    <li className="cursor-pointer hover:text-lime-600 transition">
                        <a href="/about">About</a>
                    </li>
                    <li className="cursor-pointer hover:text-lime-600 transition">
                        <a href="/extension">Extension</a>
                    </li>
                    <li className="cursor-pointer hover:text-lime-600 transition">
                        <a href="/tools">Tools</a>
                    </li>
                    <li className="cursor-pointer hover:text-lime-600 transition">
                        <a href="/blogs">Blog</a>
                    </li>
                    <div className="switchButtonWrap">
                        <CiLight
                            className={`theme-icon ${mode === "light" ? "active" : ""}`}
                            onClick={() => {
                                setMode("light");
                                localStorage.setItem("mode", "light");
                            }}
                        />
                        <FiMoon
                            className={`theme-icon ${mode === "dark" ? "active" : ""}`}
                            onClick={() => {
                                setMode("dark");
                                localStorage.setItem("mode", "dark");
                            }}
                        />
                    </div>
                    {/* Sign in / Sign up opens modal */}
                    {user ? (
                        <li ref={dropdownRef} className="relative">
                            <div
                                className="flex items-center gap-2 font-semibold text-lime-600 cursor-pointer whitespace-nowrap"
                                onClick={() => setShowDropdown(!showDropdown)}
                            >
                                <img
                                    src={user.photoURL}
                                    alt="user avatar"
                                    className="w-8 h-8 rounded-full object-cover"
                                />
                                <span className="">{user.displayName}</span>
                            </div>

                            {showDropdown && (
                                <div className="absolute right-0 mt-2 w-32 bg-white border border-gray-200 rounded-lg shadow-lg py-2 z-50">
                                    <button
                                        onClick={handleLogout}
                                        className="w-full text-left px-4 py-2 hover:bg-gray-100 transition"
                                    >
                                        Logout
                                    </button>
                                </div>
                            )}
                        </li>
                    ) : (
                        <li
                            className="cursor-pointer hover:text-lime-600 transition"
                            onClick={() => setShowModal(true)}
                        >
                            Sign in / Sign up
                        </li>
                    )}
                </ul>
            </nav>
           <div ref={targetRef} style={{ height: "20vh", padding: "50px" }}>
                <motion.div
                    style={{
                        width: "40px",
                        height: "40px",
                        background: "blue",
                        scale,
                        float: "left",
                        opacity,
                        margin: "100px auto",
                        borderRadius: "20px"
                    }}
                />
            </div>
            <section ref={targetRef} className="home-page-container">
                <div className="sticky-container">
                    <motion.div style={{ x }} className="image-motion-container">
                        {images.map((src, index) => (
                            <div key={index} className="image-wrapper">
                                <img src={src} alt={`Image ${index + 1}`} />
                            </div>
                        ))}
                    </motion.div>
                </div>
            </section>
            {/* Modal */}
            {showModal && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50"
                    onMouseDown={onOverlayClick}
                    aria-modal="true"
                    role="dialog"
                >
                    <div
                        ref={modalRef}
                        className="bg-white p-8 rounded-2xl shadow-xl w-80 text-center"
                        onMouseDown={(e) => e.stopPropagation()} // prevent overlay click when clicking inside
                    >
                        <h2 className="text-xl font-semibold mb-4">SignIn/SignUp</h2>

                        <button
                            onClick={handleContinueWithGoogle}
                            className="w-full py-3 rounded-lg border border-gray-300 hover:bg-gray-100 transition flex items-center justify-center gap-3"
                            aria-label="Continue with Google"
                        >

                            <img src="src/assets/google.png" alt="google icon" className="h-7 w-7" />
                            <span>Continue with Google</span>
                        </button>

                        <button className="mt-4 text-sm text-gray-600 hover:text-red-800 hover:underline cursor-pointer" onClick={() => setShowModal(false)}>
                            Close
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}
