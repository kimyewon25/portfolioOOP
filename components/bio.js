import { Box, Flex, Stack, Text, useColorModeValue } from '@chakra-ui/react'

export const BioGroup = ({ year, children }) => {
  const yearColor = useColorModeValue('teal.600', 'teal.200')

  return (
    <Flex
      direction={{ base: 'column', sm: 'row' }}
      align={{ base: 'flex-start', sm: 'baseline' }}
      gap={{ base: 1.5, sm: 5 }}
      mb={5}
    >
      <Text
        fontWeight="bold"
        minW="56px"
        flexShrink={0}
        color={yearColor}
        fontSize="sm"
        letterSpacing="0.02em"
      >
        {year}
      </Text>
      <Stack spacing={2} flex={1}>
        {children}
      </Stack>
    </Flex>
  )
}

export const BioItem = ({ children }) => (
  <Box fontSize="md" lineHeight="1.65">
    {children}
  </Box>
)
