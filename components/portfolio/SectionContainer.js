import { ChevronDownIcon, ChevronUpIcon } from '@chakra-ui/icons'
import {
  Box,
  Button,
  Flex,
  Heading,
  Text,
  useColorModeValue
} from '@chakra-ui/react'
import Section from '../section'

const SectionContainer = ({
  sectionKey,
  step,
  title,
  delay = 0,
  isExpanded,
  onToggle,
  children
}) => {
  const stepColor = useColorModeValue('teal.600', 'teal.200')
  const bodyId = `${sectionKey}-section-body`

  return (
    <Section id={sectionKey} delay={delay}>
      <Flex align="flex-end" justify="space-between" gap={3} mb={4}>
        <Box>
          <Text
            fontSize="xs"
            fontWeight="bold"
            letterSpacing="0.14em"
            textTransform="uppercase"
            color={stepColor}
            mb={0.5}
          >
            {step}
          </Text>
          <Heading as="h3" variant="section-title" mt={0} mb={0}>
            {title}
          </Heading>
        </Box>

        <Button
          size="xs"
          variant="ghost"
          colorScheme="teal"
          onClick={() => onToggle(sectionKey)}
          aria-expanded={isExpanded}
          aria-controls={bodyId}
          rightIcon={isExpanded ? <ChevronUpIcon /> : <ChevronDownIcon />}
          flexShrink={0}
        >
          {isExpanded ? '접기' : '펼치기'}
        </Button>
      </Flex>

      {isExpanded ? <Box id={bodyId}>{children}</Box> : null}
    </Section>
  )
}

export default SectionContainer
