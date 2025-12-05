import React, { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    const navItems = [
        { name: 'หน้าหลัก', href: '#home' },
        { name: 'สินค้าและราคา', href: '#products' },
        { name: 'วิธีใช้มูลค้างคาว', href: '#usage' },
        { name: 'เกี่ยวกับเรา', href: '#about' },
        { name: 'ติดต่อสอบถาม/สั่งซื้อ', href: '#contact' },
    ];

    return (
        <header className="sticky top-0 z-50 bg-white shadow-md">
            <div className="container mx-auto px-4 py-3 flex justify-between items-center">
                {/* Logo / Brand */}
                <div className="text-2xl font-bold text-primary">
                    มูลค้างคาวแท้ 100%
                </div>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex space-x-6 items-center">
                    {navItems.map((item) => (
                        <a
                            key={item.name}
                            href={item.href}
                            className="text-neutral-800 hover:text-primary font-medium transition-colors"
                        >
                            {item.name}
                        </a>
                    ))}
                    <a
                        href="tel:0818648064"
                        className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-full hover:bg-primary-light transition-colors"
                    >
                        <Phone size={18} />
                        <span>081-8648064</span>
                    </a>
                </nav>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-neutral-800 focus:outline-none"
                    onClick={toggleMenu}
                >
                    {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Navigation */}
            {isMenuOpen && (
                <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg">
                    <div className="flex flex-col px-4 py-2 space-y-2">
                        {navItems.map((item) => (
                            <a
                                key={item.name}
                                href={item.href}
                                className="block py-2 text-neutral-800 hover:text-primary font-medium"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {item.name}
                            </a>
                        ))}
                        <a
                            href="tel:0818648064"
                            className="flex items-center gap-2 text-primary font-bold py-2"
                        >
                            <Phone size={18} />
                            <span>081-8648064</span>
                        </a>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Header;
