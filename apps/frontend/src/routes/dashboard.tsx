import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { Box, Flex } from "@chakra-ui/react"
import styles from "./dashboard.module.scss"
import { MdAccountBalanceWallet } from "react-icons/md";
import { IoIosTrendingUp,IoIosTrendingDown } from 'react-icons/io';
import { GiPiggyBank } from "react-icons/gi";
import { Chart, useChart } from "@chakra-ui/charts"
import { CartesianGrid, Line, LineChart, Tooltip, XAxis, YAxis } from "recharts"
import { MdOutlineRestaurant } from "react-icons/md";


export const Route = createFileRoute('/dashboard')({
  component: Dashboard,
})

function Dashboard() {
  const [name, setName] = useState<string>("Евгений")
const chart = useChart({
    data: [
      { windows: 0, mac: 0, linux: 0, month: "January" },
      { windows: 165, mac: 95, linux: 110, month: "February" },
      { windows: 190, mac: 87, linux: 125, month: "March" },
      { windows: 195, mac: 88, linux: 130, month: "May" },
      { windows: 182, mac: 98, linux: 122, month: "June" },
      { windows: 175, mac: 90, linux: 115, month: "August" },
      { windows: 180, mac: 86, linux: 124, month: "October" },
      { windows: 185, mac: 91, linux: 126, month: "November" },
    ],
    series: [
      { name: "windows", color: "teal.solid" },
      { name: "mac", color: "purple.solid" },
      { name: "linux", color: "blue.solid" },
    ],
  })
  return (
  <Box className={styles.container}>
    <h2 className={styles.welcomeTitle}>Добро пожаловать, {name}</h2>
    <span className={styles.welcomeSubTitle}>Вот ваш финансовый обзор за январь 2026</span>
    <Box className={styles.gridContainer}>
        <Box bg="danger" className={styles.gridCard}>
          <div className={styles.statIcon  + " " + styles.balance}>
            <MdAccountBalanceWallet className={styles.icon}/>
          </div>
          <span className={styles.cardValue}>₽125,430</span>
          <span className={styles.cardLabel}>Текущий баланс</span>
        </Box>
        <Box bg="danger" className={styles.gridCard}>
          <div className={styles.statIcon  + " " + styles.income}>
            <IoIosTrendingUp className={styles.icon}/>
          </div>
          <span className={styles.cardValue}>₽180,000</span>
          <span className={styles.cardLabel}>Доходы</span>
        </Box>
        <Box bg="danger" className={styles.gridCard}>
          <div className={styles.statIcon  + " " + styles.expense}>
            <IoIosTrendingDown  className={styles.icon}/>
          </div>
          <span className={styles.cardValue}>₽125,430</span>
          <span className={styles.cardLabel}>Расходы</span>
        </Box>
        <Box bg="danger" className={styles.gridCard}>
          <div className={styles.statIcon  + " " + styles.savings}>
            <GiPiggyBank className={styles.icon}/>
          </div>
          <span className={styles.cardValue}>32%</span>
          <span className={styles.cardLabel}>Сбережения</span>
        </Box>
    </Box>
    <Box className={styles.expenseContainer}>
        <Box bg="danger" className={styles.dynamicExpenses}>
            <span className={styles.titleExpenses}>Динамика расходов</span>
            <Chart.Root maxH="sm" chart={chart}>
      <LineChart data={chart.data}>
        <CartesianGrid stroke={chart.color("border")} vertical={false} />
        <XAxis
          axisLine={false}
          dataKey={chart.key("month")}
          tickFormatter={(value) => value.slice(0, 3)}
          stroke={chart.color("border")}
        />
        <YAxis
          axisLine={false}
          tickLine={false}
          tickMargin={10}
          stroke={chart.color("border")}
        />
        <Tooltip
          animationDuration={100}
          cursor={false}
          content={<Chart.Tooltip />}
        />
        {chart.series.map((item) => (
          <Line
            key={item.name}
            isAnimationActive={false}
            dataKey={chart.key(item.name)}
            stroke={chart.color(item.color)}
            strokeWidth={2}
            dot={false}
          />
        ))}
      </LineChart>
    </Chart.Root>
        </Box>
        <Box bg="danger" className={styles.expensesRecent}>
          <span className={styles.expensesTitle}>Последние расходы</span>
          <Flex className={styles.expenseItem} align="center" justify="space-between">
            <Flex gap={3}>
            <div className={`${styles.expenseIcon} ${styles.restarautant}`}>
              <MdOutlineRestaurant size={32} className={styles.icon} />
            </div>
            <Flex direction="column">
              <span className={styles.expenseName}>Супермаркет</span>
              <span className={styles.expenseDate}>Сегодня, 14:30</span>
            </Flex>
            </Flex>
            <div>
              <span className={styles.expenseAmountMinus}>-₽3,250</span>
            </div>
          </Flex>
          <Flex className={styles.expenseItem} align="center" justify="space-between">
            <Flex gap={3}>
            <div className={`${styles.expenseIcon} ${styles.restarautant}`}>
              <MdOutlineRestaurant size={32} className={styles.icon} />
            </div>
            <Flex direction="column">
              <span className={styles.expenseName}>Супермаркет</span>
              <span className={styles.expenseDate}>Сегодня, 14:30</span>
            </Flex>
            </Flex>
            <div>
              <span className={styles.expenseAmountMinus}>-₽3,250</span>
            </div>
          </Flex>

        </Box>
    </Box>
    </Box>
)}