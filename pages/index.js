import { useEffect, useMemo, useState } from 'react'
import { EmailIcon } from '@chakra-ui/icons'
import {
  Badge,
  Box,
  Button,
  Container,
  Divider,
  Flex,
  Heading,
  HStack,
  SimpleGrid,
  Stack,
  Text,
  chakra,
  useColorModeValue
} from '@chakra-ui/react'
import {
  IoCodeSlashOutline,
  IoLanguageOutline,
  IoLogoGithub,
  IoSparklesOutline
} from 'react-icons/io5'
import Paragraph from '../components/paragraph'
import ActivityCard from '../components/portfolio/ActivityCard'
import ContactSectionContent from '../components/portfolio/ContactSectionContent'
import JourneyTimeline from '../components/portfolio/JourneyTimeline'
import ProjectCard from '../components/portfolio/ProjectCard'
import ProjectExplorerToolbar from '../components/portfolio/ProjectExplorerToolbar'
import SectionContainer from '../components/portfolio/SectionContainer'
import SkillSectionContent from '../components/portfolio/SkillSectionContent'
import {
  ABOUT_INTERESTS,
  COURSEWORK,
  HERO_PILLARS,
  PROFILE_META,
  PortfolioQueryService,
  PortfolioUIStateManager,
  createDefaultPortfolioCatalog
} from '../lib/portfolio/index.mjs'

const STORAGE_KEY = 'portfolio-oop-ui-state-v1'

const ProfileImage = chakra('img', {
  shouldForwardProp: prop =>
    ['width', 'height', 'src', 'alt', 'loading'].includes(prop)
})

const PILLAR_ICON_MAP = {
  language: IoLanguageOutline,
  sparkles: IoSparklesOutline,
  code: IoCodeSlashOutline
}

const Home = () => {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''
  const bannerBg = useColorModeValue('whiteAlpha.600', 'whiteAlpha.200')
  const profileRingColor = useColorModeValue(
    'whiteAlpha.900',
    'whiteAlpha.800'
  )
  const cardBg = useColorModeValue('whiteAlpha.700', 'whiteAlpha.100')
  const cardBorder = useColorModeValue('blackAlpha.100', 'whiteAlpha.200')
  const subTextColor = useColorModeValue('gray.600', 'whiteAlpha.700')
  const accentColor = useColorModeValue('teal.600', 'teal.200')

  const catalog = useMemo(() => createDefaultPortfolioCatalog(), [])
  const queryService = useMemo(
    () => new PortfolioQueryService(catalog),
    [catalog]
  )
  const [uiState, setUiState] = useState(
    () => new PortfolioUIStateManager(catalog)
  )
  const [isHydrated, setIsHydrated] = useState(false)
  const [validationError, setValidationError] = useState(null)

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (raw) {
        setUiState(PortfolioUIStateManager.hydrate(catalog, raw))
      }
    } catch {
      // Ignore storage access errors in restricted or private browser contexts.
    } finally {
      setIsHydrated(true)
    }
  }, [catalog])

  useEffect(() => {
    if (!isHydrated) {
      return
    }
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(uiState.snapshot())
      )
    } catch {
      // Ignore storage quota or private-mode write errors.
    }
  }, [isHydrated, uiState])

  const sectionsByKey = useMemo(
    () =>
      new Map(catalog.getSections().map(section => [section.key, section])),
    [catalog]
  )
  const criteria = uiState.getCriteria()

  const projectQuery = useMemo(
    () => queryService.querySection('projects', criteria),
    [queryService, criteria]
  )
  const projectCategories = useMemo(
    () => catalog.getAllCategories('projects'),
    [catalog]
  )
  const projectTags = useMemo(() => catalog.getAllTags('projects'), [catalog])
  const skillEntries = useMemo(
    () => catalog.getSectionEntries('skills'),
    [catalog]
  )
  const activityEntries = useMemo(
    () => catalog.getSectionEntries('activities'),
    [catalog]
  )
  const journeyEntries = useMemo(
    () => catalog.getSectionEntries('journey'),
    [catalog]
  )
  const contactEntries = useMemo(
    () => catalog.getSectionEntries('contact'),
    [catalog]
  )

  const handleToggleSection = sectionKey => {
    setUiState(prev => {
      const next = prev.clone()
      next.toggleSection(sectionKey)
      return next
    })
  }

  const handleToggleProjectDetail = projectId => {
    setUiState(prev => {
      const next = prev.clone()
      next.toggleEntryDetail('projects', projectId)
      return next
    })
  }

  const handleCriteriaUpdate = updater => {
    const preview = uiState.clone().tryUpdateCriteria(updater)
    if (!preview.ok) {
      setValidationError(
        preview.error?.message || '유효하지 않은 필터 조건입니다.'
      )
      return
    }
    setValidationError(null)
    setUiState(prev => {
      const next = prev.clone()
      const result = next.tryUpdateCriteria(updater)
      return result.ok ? next : prev
    })
  }

  const handleResetFilters = () => {
    setValidationError(null)
    setUiState(prev => {
      const next = prev.clone()
      next.resetFilters()
      return next
    })
  }

  const aboutSection = sectionsByKey.get('about')
  const projectsSection = sectionsByKey.get('projects')
  const skillsSection = sectionsByKey.get('skills')
  const activitiesSection = sectionsByKey.get('activities')
  const journeySection = sectionsByKey.get('journey')
  const contactSection = sectionsByKey.get('contact')

  return (
    <Container maxW="660px">
      <Box
        borderRadius="lg"
        mb={6}
        px={4}
        py={3}
        textAlign="center"
        bg={bannerBg}
        borderWidth="1px"
        borderColor={cardBorder}
        css={{ backdropFilter: 'blur(10px)' }}
      >
        <Text fontWeight="bold" fontSize="sm" color={accentColor}>
          {PROFILE_META.bannerTitle}
        </Text>
        <Text fontSize="xs" color={subTextColor} mt={0.5}>
          {PROFILE_META.bannerSubtitle}
        </Text>
      </Box>

      <Box display={{ md: 'flex' }} alignItems="center" mb={5}>
        <Box flexGrow={1}>
          <Heading as="h2" variant="page-title">
            {PROFILE_META.nameKo}{' '}
            <Text
              as="span"
              fontSize="xl"
              fontWeight="normal"
              color={subTextColor}
            >
              {PROFILE_META.nameEn}
            </Text>
          </Heading>
          <Text mt={1.5} fontSize="sm" fontWeight="medium" lineHeight="1.7">
            {PROFILE_META.affiliation}
          </Text>
          <Text fontSize="sm" color={subTextColor}>
            {PROFILE_META.teachingTrack}
          </Text>
        </Box>

        <Box
          flexShrink={0}
          mt={{ base: 4, md: 0 }}
          ml={{ md: 6 }}
          textAlign="center"
        >
          <Box
            borderColor={profileRingColor}
            borderWidth={2}
            borderStyle="solid"
            w="108px"
            h="108px"
            display="inline-block"
            borderRadius="full"
            overflow="hidden"
            boxShadow="md"
          >
            <ProfileImage
              src={`${basePath}${PROFILE_META.profileImage}`}
              alt={PROFILE_META.profileImageAlt}
              width="108"
              height="108"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center center'
              }}
            />
          </Box>
        </Box>
      </Box>

      <Box mb={8}>
        <Text fontSize="sm" lineHeight="1.8" color={subTextColor} mb={4}>
          {PROFILE_META.intro}
        </Text>

        <SimpleGrid columns={{ base: 1, sm: 3 }} spacing={3} mb={5}>
          {HERO_PILLARS.map(pillar => {
            const IconComponent = PILLAR_ICON_MAP[pillar.iconKey]
            return (
              <Box
                key={pillar.id}
                p={3.5}
                borderRadius="lg"
                bg={cardBg}
                borderWidth="1px"
                borderColor={cardBorder}
                css={{ backdropFilter: 'blur(6px)' }}
              >
                <HStack color={accentColor} mb={1} spacing={1.5}>
                  {IconComponent ? <IconComponent /> : null}
                  <Text fontWeight="bold" fontSize="sm">
                    {pillar.title}
                  </Text>
                </HStack>
                <Text fontSize="xs" color={subTextColor}>
                  {pillar.subtitle}
                </Text>
              </Box>
            )
          })}
        </SimpleGrid>

        <HStack justify="center" spacing={3}>
          <Button
            as="a"
            href={PROFILE_META.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            leftIcon={<IoLogoGithub />}
            variant="outline"
            colorScheme="teal"
            size="sm"
          >
            GitHub
          </Button>
          <Button
            as="a"
            href={PROFILE_META.emailHref}
            leftIcon={<EmailIcon />}
            colorScheme="teal"
            size="sm"
          >
            Contact Me
          </Button>
        </HStack>
      </Box>

      <SectionContainer
        sectionKey={aboutSection.key}
        step={aboutSection.step}
        title={aboutSection.title}
        delay={0.1}
        isExpanded={uiState.isSectionExpanded(aboutSection.key)}
        onToggle={handleToggleSection}
      >
        {PROFILE_META.aboutParagraphs.map((paragraph, index) => (
          <Box key={paragraph} mt={index > 0 ? 3 : 0}>
            <Paragraph>{paragraph}</Paragraph>
          </Box>
        ))}

        <Box
          mt={5}
          p={4}
          borderRadius="lg"
          bg={cardBg}
          borderWidth="1px"
          borderColor={cardBorder}
        >
          <Text fontWeight="bold" fontSize="sm" mb={3} color={accentColor}>
            Technical Interests
          </Text>
          <SimpleGrid columns={{ base: 1, sm: 2 }} spacing={3} fontSize="xs">
            {ABOUT_INTERESTS.map(interest => (
              <Box key={interest.title}>
                <Text fontWeight="bold" mb={0.5}>
                  {interest.title}
                </Text>
                <Text color={subTextColor}>{interest.description}</Text>
              </Box>
            ))}
          </SimpleGrid>

          <Divider my={3.5} />

          <Text fontWeight="bold" fontSize="sm" mb={2} color={accentColor}>
            Education &amp; Relevant Coursework
          </Text>
          <Text fontSize="xs" fontWeight="medium" mb={2}>
            {PROFILE_META.educationTitle}
          </Text>
          <Flex wrap="wrap" gap={1.5}>
            {COURSEWORK.map(course => (
              <Badge
                key={course}
                variant="subtle"
                colorScheme="teal"
                fontSize="11px"
                px={2}
                py={0.5}
                borderRadius="md"
                textTransform="none"
              >
                {course}
              </Badge>
            ))}
          </Flex>
        </Box>
      </SectionContainer>

      <SectionContainer
        sectionKey={projectsSection.key}
        step={projectsSection.step}
        title={projectsSection.title}
        delay={0.18}
        isExpanded={uiState.isSectionExpanded(projectsSection.key)}
        onToggle={handleToggleSection}
      >
        <ProjectExplorerToolbar
          criteria={criteria}
          categories={projectCategories}
          tags={projectTags}
          totalCount={projectQuery.totalCount}
          matchedCount={projectQuery.matchedCount}
          validationError={validationError}
          onKeywordChange={keyword =>
            handleCriteriaUpdate(current => current.withKeyword(keyword))
          }
          onCategoryChange={category =>
            handleCriteriaUpdate(current => current.withCategory(category))
          }
          onToggleTag={tag =>
            handleCriteriaUpdate(current => current.toggleTag(tag))
          }
          onSortChange={sortBy =>
            handleCriteriaUpdate(current => current.withSortBy(sortBy))
          }
          onReset={handleResetFilters}
        />

        {projectQuery.matchedCount === 0 ? (
          <Box
            p={6}
            borderRadius="lg"
            bg={cardBg}
            borderWidth="1px"
            borderColor={cardBorder}
            textAlign="center"
            css={{ backdropFilter: 'blur(6px)' }}
          >
            <Text fontWeight="bold" fontSize="sm" mb={1}>
              조건에 일치하는 프로젝트가 없습니다.
            </Text>
            <Text fontSize="xs" color={subTextColor} mb={4}>
              검색어나 카테고리·태그 필터를 조정하거나 초기화해 보세요.
            </Text>
            <Button
              size="sm"
              colorScheme="teal"
              onClick={handleResetFilters}
            >
              필터 초기화
            </Button>
          </Box>
        ) : (
          <Stack spacing={4}>
            {projectQuery.items.map(project => (
              <ProjectCard
                key={project.id}
                project={project}
                selectedTags={criteria.selectedTags}
                isDetailExpanded={uiState.isEntryDetailExpanded(
                  'projects',
                  project.id
                )}
                onToggleTag={tag =>
                  handleCriteriaUpdate(current => current.toggleTag(tag))
                }
                onToggleDetail={handleToggleProjectDetail}
              />
            ))}
          </Stack>
        )}
      </SectionContainer>

      <SectionContainer
        sectionKey={skillsSection.key}
        step={skillsSection.step}
        title={skillsSection.title}
        delay={0.24}
        isExpanded={uiState.isSectionExpanded(skillsSection.key)}
        onToggle={handleToggleSection}
      >
        <SkillSectionContent entries={skillEntries} />
      </SectionContainer>

      <SectionContainer
        sectionKey={activitiesSection.key}
        step={activitiesSection.step}
        title={activitiesSection.title}
        delay={0.28}
        isExpanded={uiState.isSectionExpanded(activitiesSection.key)}
        onToggle={handleToggleSection}
      >
        <Stack spacing={4}>
          {activityEntries.map(activity => (
            <ActivityCard key={activity.id} activity={activity} />
          ))}
        </Stack>
      </SectionContainer>

      <SectionContainer
        sectionKey={journeySection.key}
        step={journeySection.step}
        title={journeySection.title}
        delay={0.32}
        isExpanded={uiState.isSectionExpanded(journeySection.key)}
        onToggle={handleToggleSection}
      >
        <JourneyTimeline steps={journeyEntries} />
      </SectionContainer>

      <SectionContainer
        sectionKey={contactSection.key}
        step={contactSection.step}
        title={contactSection.title}
        delay={0.36}
        isExpanded={uiState.isSectionExpanded(contactSection.key)}
        onToggle={handleToggleSection}
      >
        <ContactSectionContent
          contacts={contactEntries}
          footerTitle={PROFILE_META.footerTitle}
          footerSubtitle={PROFILE_META.footerSubtitle}
        />
      </SectionContainer>
    </Container>
  )
}

export default Home
