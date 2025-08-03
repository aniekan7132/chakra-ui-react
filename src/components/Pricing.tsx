import {
  Box,
  Flex,
  Heading,
  Text,
  Button,
  HStack,
  Stack,
  type StackProps,
} from "@chakra-ui/react";
import { Icon } from "@chakra-ui/react";
import { CheckIcon } from "../icons/Icon";

export function ListItem(props: StackProps) {
  const { children, ...rest } = props;

  return (
    <HStack as="li" spacing="20px" {...rest}>
      <Icon as={CheckIcon} h="22px" w="22px" />
      <Text>{children}</Text>
    </HStack>
  );
}

export function Pricing() {
  return (
    <Box
      maxW="994px"
      margin="auto"
      mt="-256px"
      borderRadius="12px"
      overflow="hidden"
      boxShadow="0px 20px 25px -5px rgba(0, 0, 0, 0.1), 0px 10px 10px -5px rgba(0, 0, 0, 0.04)"
    >
      <Flex>
        <Box bg="#F0EAFB" p="60px">
          <Text fontSize="24px" fontWeight="800">
            Premium PRO
          </Text>
          <Heading as="h3" fontSize="60px" mt="16px">
            $329
          </Heading>
          <Text color="#171923" fontSize="18px" fontWeight="800" mt="8px">
            billed just once
          </Text>
          <Button colorScheme="purple" size="lg" w="282px" mt="24px">
            Get Started
          </Button>
        </Box>
        <Box p="60px" fontSize="18px" bg="white">
          <Text textAlign="left">
            Acess these features when you get this pricing package business
          </Text>
          <Stack as="ul" spacing="20px" mt="24px">
            <ListItem>International calling messaging API</ListItem>
            <ListItem>Additional phone numbers</ListItem>
            <ListItem>Automated messages via zappier</ListItem>
            <ListItem>24/7 support and consulting</ListItem>
          </Stack>
        </Box>
      </Flex>
    </Box>
  );
}
