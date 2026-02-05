import React, { useState } from 'react'
import { Box, Flex } from "@chakra-ui/react"
import { Link } from '@tanstack/react-router'
import { ColorModeButton } from "@/components/ui/color-mode"
import { MdAccountBalanceWallet, MdDashboard,MdOutlineListAlt,MdAnalytics } from "react-icons/md";
import { IoMdAddCircle,IoMdSettings } from "react-icons/io";
import { FaUser,FaBell } from "react-icons/fa";
import styles from "./Header.module.scss"

export function Header() {
   const [activeIndex,setActiveIndex] = useState<number | null>(null)
   function handleClickNav(index: number): void {
    setActiveIndex(index)
   }
   
  return (
    <Box bg="#3f51b5" color="white">
            <Flex align="center" justify="space-between" className={styles.container}>
            <Link className={styles.logoText} to="/"><MdAccountBalanceWallet size={24} />ExpenseTracker</Link>
        <nav>
            <ul className={styles.navBlock}>
                 <Link to="/dashboard" onClick={() => handleClickNav(1)} className={activeIndex === 1 ? styles.active : ""}>
                    <MdDashboard/>
                    Главная
                </Link>
                <Link to="/addexpense" onClick={() => handleClickNav(2)} className={activeIndex === 2 ? styles.active : ""}>
                    <IoMdAddCircle />
                    Добавить
                </Link>
                <Link to="/expense" onClick={() => handleClickNav(3)} className={activeIndex === 3 ? styles.active : ""}>
                    <MdOutlineListAlt />
                    Расходы
                </Link>
                <li><ColorModeButton /></li>
            </ul>
        </nav>
        <Flex    gap={5}>
            <FaBell />
            <FaUser />
        </Flex>
        </Flex>
    </Box>
  )
}
