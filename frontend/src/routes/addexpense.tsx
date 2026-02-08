import { Box,Grid,Flex,Text,Input,Textarea,Button } from '@chakra-ui/react'
import { createFileRoute } from '@tanstack/react-router'
import { MdOutlineRestaurant, MdShoppingBag, MdMovie, MdReceipt, MdLocalHospital } from "react-icons/md";
import { IoCarSharp } from "react-icons/io5";


import styles from "./addexpense.module.scss" 

export const Route = createFileRoute('/addexpense')({
  component: RouteComponent,
})

function RouteComponent() {
  return <Box >
  <h2 className={styles.titleExpenses}>Добавить расход</h2>
  <Flex gap="30px" align="flex-start">
      <Box  flex={2} display="flex" flexDirection="column" mt={10} gap="20px" >
        <Box     
            bg="danger"
            borderRadius="8px" 
            boxShadow="md"
            minHeight="500px"
            p={8}
          >
            <Box mb={8}>
              <Text fontWeight="500" color="#3f51b5" mb={3}>Сумма</Text>
              <Input 
                type="text" 
                placeholder="0.00 ₽" 
                size="lg" 
                fontSize="24px"
              />
            </Box>
            <Box
          display="flex" 
          flexDirection="column" 
          gap="20px"
          >
              <Text color="#3f51b5" fontWeight="500" mb={3}>Категория</Text>
              <Grid templateColumns="repeat(3, 1fr)" gap="15px">
                <Box 
                p="8px"
                display="flex" 
                flexDirection="column" 
                alignItems="center" 
                justifyContent="center" 
                borderRadius="5px" 
                cursor="pointer"
                _hover={{ bg: "shadow" }}
                >
                  <Box bg="rgba(255, 152, 0, 0.1)" color="#ff5722" className={styles.statIcon} mb={2}>
            <MdOutlineRestaurant className={styles.icon}/>
          </Box>
                  <Text>Еда</Text>
                  </Box>
                  <Box
                  display="flex"
                  borderRadius="5px" 
                  p="8px"
                  justifyContent="center"
                  flexDirection="column"
                  alignItems="center"
                  cursor="pointer" 
                  _hover={{ bg: "shadow" }}
                  >
                  <Box bg="rgba(3, 169, 244, 0.1)"  color="#03a9f4" className={styles.statIcon} mb={2}>
            <IoCarSharp className={styles.icon}/>
          </Box>
                  <Text>Транспорт</Text>
                  </Box>
                <Box 
                display="flex" 
                borderRadius="5px" 
                p="8px"
                justifyContent="center" 
                flexDirection="column" 
                alignItems="center"
                cursor="pointer"
                _hover={{ bg: "shadow" }}
                >
                  <Box bg="rgba(156, 39, 176, 0.1)" color="#9c27b0" className={styles.statIcon} mb={2}>
            <MdShoppingBag className={styles.icon}/>
          </Box>
                  <Text>Покупки</Text>
                  </Box>
                <Box 
                display="flex" 
                borderRadius="5px" 
                p="8px"
                justifyContent="center" 
                flexDirection="column" 
                alignItems="center"
                cursor="pointer"
                _hover={{ bg: "shadow" }}
                >
                  <Box bg="rgba(255, 193, 7, 0.1)" color="#ffc107" className={styles.statIcon} mb={2}>
            <MdMovie className={styles.icon}/>
          </Box>
          <Text>Развлечения</Text>
          </Box>
                <Box 
                p="8px"
                display="flex" 
                justifyContent="center" 
                flexDirection="column" 
                alignItems="center"
                borderRadius="5px"
                cursor="pointer"
                _hover={{ bg: "shadow" }}
                >
                  <Box bg="#4caf501a" color="#4caf50" className={styles.statIcon} mb={2}>
            <MdReceipt className={styles.icon}/>
          </Box>
                  <Text>Счета</Text>
                  </Box>
                <Box 
                display="flex" 
                p="8px"
                justifyContent="center" 
                flexDirection="column" 
                alignItems="center"
                borderRadius="5px" 
                cursor="pointer"
                _hover={{ bg: "shadow" }}
                >
                  <Box bg="rgba(233, 30, 99, 0.1)" color="#e91e63" className={styles.statIcon} mb={2}>
            <MdLocalHospital className={styles.icon}/>
          </Box>
                  <Text>Здоровье</Text>
                  </Box>
              </Grid>
            </Box>
            <Flex mt={10} gap="20px">
                <Box flex={1}>
                  <Text fontWeight="500" color="#3f51b5" mb={2}>Дата</Text>
                  <Input type="date" color="#3f51b5" />
                </Box>
                <Box flex={1}>
                  <Text fontWeight="500" color="#3f51b5" mb={2}>Время</Text>
                  <Input type="time" color="#3f51b5" />
                </Box>
              </Flex>
              <Box mt={5}>
                <Text fontWeight="500" color="#3f51b5" mb={2}>Описание</Text>
                <Textarea 
                  placeholder="Добавьте заметки о расходе..." 
                  resize="none" 
                  minHeight="100px"
                />
              </Box>
               <Flex justifyContent="space-between" mt="auto" pt={4}>
                <Button 
                  variant="outline" 
                  borderColor="#3f51b5" 
                  color="#3f51b5" 
                  _hover={{ bg: 'rgba(63, 81, 181, 0.05)' }}
                >
                  Отмена
                </Button>
                <Button 
                  bg="#3f51b5" 
                  color="white" 
                  _hover={{ bg: '#303f9f' }}
                >
                  Сохранить
                </Button>
              </Flex>
            </Box>
            
      </Box>
       <Box mt={10} flex={1} display="flex" flexDirection="column" gap="20px">
          <Box 
            bg="danger"
            borderRadius="8px" 
            boxShadow="md" 
            p="20px" 
            h="200px"
          >
             <Text fontSize="18px" fontWeight="500" color="#3f51b5">Советы</Text>
          </Box>
          <Box 
            flex={1} 
            bg="danger" 
            borderRadius="8px" 
            boxShadow="md" 
            p="20px" 
            minHeight="300px"
          >
            <Text fontSize="18px" fontWeight="500" color="#3f51b5">Недавние расходы</Text>
          </Box>
        </Box>
      </Flex>
  </Box>
}
