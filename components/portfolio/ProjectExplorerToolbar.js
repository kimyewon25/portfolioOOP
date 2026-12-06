import { SearchIcon } from '@chakra-ui/icons'
import {
  Alert,
  AlertIcon,
  Box,
  Button,
  Flex,
  HStack,
  Input,
  InputGroup,
  InputLeftElement,
  Select,
  Stack,
  Text,
  useColorModeValue
} from '@chakra-ui/react'

const SORT_OPTIONS = [
  { value: 'default', label: '기본 순서' },
  { value: 'title-asc', label: '제목 오름차순 (A-Z)' },
  { value: 'title-desc', label: '제목 내림차순 (Z-A)' },
  { value: 'highlight-first', label: '수상 · 배포 우선' }
]

const ProjectExplorerToolbar = ({
  criteria,
  categories,
  tags,
  totalCount,
  matchedCount,
  validationError,
  onKeywordChange,
  onCategoryChange,
  onToggleTag,
  onSortChange,
  onReset
}) => {
  const cardBg = useColorModeValue('whiteAlpha.700', 'whiteAlpha.100')
  const cardBorder = useColorModeValue('blackAlpha.100', 'whiteAlpha.200')
  const subTextColor = useColorModeValue('gray.600', 'whiteAlpha.700')
  const inputBg = useColorModeValue('white', 'whiteAlpha.100')

  const selectedTagsLower = new Set(
    criteria.selectedTags.map(tag => tag.toLowerCase())
  )

  return (
    <Box
      p={4}
      mb={4}
      borderRadius="lg"
      bg={cardBg}
      borderWidth="1px"
      borderColor={cardBorder}
      css={{ backdropFilter: 'blur(6px)' }}
    >
      <Stack spacing={3}>
        <Flex direction={{ base: 'column', sm: 'row' }} gap={2}>
          <InputGroup size="sm" flex={1}>
            <InputLeftElement pointerEvents="none">
              <SearchIcon color={subTextColor} />
            </InputLeftElement>
            <Input
              value={criteria.keyword}
              onChange={e => onKeywordChange(e.target.value)}
              placeholder="프로젝트 검색 (제목, 기술 스택, 설명)"
              aria-label="프로젝트 검색"
              bg={inputBg}
              borderColor={cardBorder}
              borderRadius="md"
            />
          </InputGroup>

          <Select
            size="sm"
            w={{ base: '100%', sm: '190px' }}
            value={criteria.sortBy}
            onChange={e => onSortChange(e.target.value)}
            aria-label="프로젝트 정렬 기준"
            bg={inputBg}
            borderColor={cardBorder}
            borderRadius="md"
          >
            {SORT_OPTIONS.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
        </Flex>

        <Box>
          <Text fontSize="xs" fontWeight="bold" color={subTextColor} mb={1.5}>
            Category
          </Text>
          <Flex wrap="wrap" gap={1.5}>
            <Button
              size="xs"
              borderRadius="md"
              colorScheme="teal"
              variant={criteria.category === 'all' ? 'solid' : 'outline'}
              onClick={() => onCategoryChange('all')}
            >
              All
            </Button>
            {categories.map(category => {
              const isActive =
                criteria.category.toLowerCase() === category.toLowerCase()
              return (
                <Button
                  key={category}
                  size="xs"
                  borderRadius="md"
                  colorScheme="teal"
                  variant={isActive ? 'solid' : 'outline'}
                  onClick={() => onCategoryChange(category)}
                >
                  {category}
                </Button>
              )
            })}
          </Flex>
        </Box>

        <Box>
          <Text fontSize="xs" fontWeight="bold" color={subTextColor} mb={1.5}>
            Tags
          </Text>
          <Flex wrap="wrap" gap={1.5}>
            {tags.map(tag => {
              const isSelected = selectedTagsLower.has(tag.toLowerCase())
              return (
                <Button
                  key={tag}
                  size="xs"
                  borderRadius="md"
                  colorScheme="teal"
                  variant={isSelected ? 'solid' : 'ghost'}
                  borderWidth="1px"
                  borderColor={isSelected ? 'teal.400' : cardBorder}
                  onClick={() => onToggleTag(tag)}
                  aria-pressed={isSelected}
                >
                  {tag}
                </Button>
              )
            })}
          </Flex>
        </Box>

        {validationError ? (
          <Alert status="warning" borderRadius="md" py={2} fontSize="xs">
            <AlertIcon />
            {validationError}
          </Alert>
        ) : null}

        <Flex
          align="center"
          justify="space-between"
          pt={2}
          borderTopWidth="1px"
          borderColor={cardBorder}
        >
          <Text fontSize="xs" fontWeight="semibold" color={subTextColor}>
            표시 중: {matchedCount} / {totalCount}
          </Text>
          <HStack spacing={2}>
            <Button
              size="xs"
              variant="outline"
              colorScheme="teal"
              onClick={onReset}
            >
              초기화
            </Button>
          </HStack>
        </Flex>
      </Stack>
    </Box>
  )
}

export default ProjectExplorerToolbar
