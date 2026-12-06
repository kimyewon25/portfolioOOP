import {
  Badge,
  Box,
  Flex,
  Heading,
  ListItem,
  Text,
  UnorderedList,
  useColorModeValue
} from '@chakra-ui/react'

const ActivityCard = ({ activity }) => {
  const model =
    typeof activity?.toDisplayModel === 'function'
      ? activity.toDisplayModel()
      : activity

  const cardBg = useColorModeValue('whiteAlpha.700', 'whiteAlpha.100')
  const cardBorder = useColorModeValue('blackAlpha.100', 'whiteAlpha.200')
  const subTextColor = useColorModeValue('gray.600', 'whiteAlpha.700')

  return (
    <Box
      p={5}
      borderRadius="lg"
      bg={cardBg}
      borderWidth="1px"
      borderColor={cardBorder}
    >
      {model.roleBadge ? (
        <Flex
          justify="space-between"
          align="baseline"
          wrap="wrap"
          gap={2}
          mb={2}
        >
          <Heading as="h4" size="sm">
            {model.title}
          </Heading>
          <Badge colorScheme={model.badgeColorScheme} variant="subtle">
            {model.roleBadge}
          </Badge>
        </Flex>
      ) : (
        <Heading as="h4" size="sm" mb={2}>
          {model.title}
        </Heading>
      )}

      {model.highlights.length > 0 ? (
        <UnorderedList spacing={1.5} fontSize="sm" color={subTextColor} pl={1}>
          {model.highlights.map(highlight => (
            <ListItem key={highlight}>{highlight}</ListItem>
          ))}
        </UnorderedList>
      ) : null}

      {model.narrative ? (
        <Text
          fontSize="sm"
          lineHeight="1.8"
          color={subTextColor}
          mt={model.highlights.length > 0 ? 3 : 0}
        >
          {model.narrative}
        </Text>
      ) : null}
    </Box>
  )
}

export default ActivityCard
