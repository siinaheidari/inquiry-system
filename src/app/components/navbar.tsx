'use client'

import {Navbar, NavbarBrand, NavbarItem} from "@heroui/react";
import {NavbarContent} from "@heroui/navbar";
import Link from "next/link";
import {Button} from "@heroui/button";
import {Image} from "@heroui/image";
import satpayLogo from "../../../public/images/satpay.svg"

const NavMenu = () => {
    return (
        <Navbar shouldHideOnScroll>
            <NavbarBrand>
                <Image src={satpayLogo?.src} />
            </NavbarBrand>
            <NavbarContent className="hidden sm:flex gap-4" justify="center">
                <NavbarItem>
                    <Link color="foreground" href="#">
                        دسته‌بندی خدمات
                    </Link>
                </NavbarItem>
                <NavbarItem isActive>
                    <Link aria-current="page" href="#">
                        Customers
                    </Link>
                </NavbarItem>
                <NavbarItem>
                    <Link color="foreground" href="#">
                        Integrations
                    </Link>
                </NavbarItem>
            </NavbarContent>
            <NavbarContent justify="end">
                <NavbarItem className="hidden lg:flex">
                    <Link href="#">Login</Link>
                </NavbarItem>
                <NavbarItem>
                    <Button as={Link} color="primary" href="#" variant="flat">
                        Sign Up
                    </Button>
                </NavbarItem>
            </NavbarContent>
        </Navbar>
    );
};

export default NavMenu;
