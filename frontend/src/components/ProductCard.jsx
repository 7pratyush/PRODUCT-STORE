import { Box, Heading, HStack, Button, Image, Text } from '@chakra-ui/react';
import React from 'react';
import { useColorModeValue } from './ui/color-mode';
import { MdDelete } from "react-icons/md";
import { useProductStore } from '@/store/product';
import { toaster } from "@/components/ui/toaster";

export const ProductCard = ({ product }) => {
    const textColor = useColorModeValue("gray.600", "gray.200");
    const bg = useColorModeValue("white", "gray.800");

    const { deleteProduct } = useProductStore();

    const handleDeleteProduct = async (pid) => {
        const { success, message } = await deleteProduct(pid);
        if (!success) {
            toaster.create({
            title: "Error",
            description: message,
            status: "error",
            isClosable: true
            });
        } else {
            toaster.create({
            title: "Success",
            description: message,
            status: "success",
            isClosable: true
            });
        } 
    }

  return (
    <Box
        shadow={"lg"}
        rounded={"lg"}
        overflow={"hidden"}
        transition={"all 0.3s"}
        _hover={{ transform: "translateY(-5px)", shadow: "xl"}}
        bg={bg}
        m={15}
    >
        <Image src={product.image} alt={product.name} h={48} w={"full"} objectFit={"cover"} />

        <Box p={4}>
            <Heading as={"h3"} size={"md"} mb={2} color={"white"}>
                {product.name}
            </Heading>

            <Text fontWeight={"bold"} fontSize={"xl"} color={textColor} mb={4}>
                ${product.price}
            </Text>

            <HStack spacing={2}>
                <Button bg='red.300' size={'sm'} onClick={() => handleDeleteProduct(product._id)}>
                    {<MdDelete />} 
                </Button>
            </HStack>
        </Box>
    </Box>
  )
}
