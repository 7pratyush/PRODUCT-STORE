import { ProductCard } from '../components/ProductCard.jsx'
import { useProductStore } from '@/store/product'
import { Container, SimpleGrid, Text, VStack } from '@chakra-ui/react'
import React from 'react'
import { Link } from 'react-router-dom'

export const HomePage = () => {
  const { fetchProducts, products } = useProductStore();

  React.useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return (
    <Container maxW="container.sm" py={12}>
      <VStack spacing={8}>
        <Text
          fontSize={"30px"}
          fontWeight={"bold"}
          textAlign={"center"}
          backgroundImage="linear-gradient(to right, var(--chakra-colors-cyan-400), var(--chakra-colors-blue-500))"
          backgroundClip="text"
        >
          Current Products 🚀
        </Text>

        <SimpleGrid 
          columns={{
            base: 1,
            md: 2,
            lg: 3
          }}
          spacing={10}
          w={"full"}
        >
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </SimpleGrid>

        {products.length === 0 && (
          <Text fontSize={"xl"} textAlign={"center"} fontWeight={"bold"} color={"gray.500"}>
          No products found 😢 {" "}
          <Link to={"/create"}>
            <Text as={"span"} color={"blue.500"} _hover={{ textDecoration: "underline"}}>
              Create a product 
            </Text>
          </Link>
        </Text>)}
      </VStack>
    </Container>
  )
}
