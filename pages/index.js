import {
  Link,
  Container,
  Heading,
  Box,
  Button,
  List,
  ListItem,
  UnorderedList,
  Badge,
  Flex,
  HStack,
  Stack,
  Text,
  SimpleGrid,
  Divider,
  useColorModeValue,
  chakra
} from '@chakra-ui/react'
import { EmailIcon, ExternalLinkIcon } from '@chakra-ui/icons'
import Paragraph from '../components/paragraph'
import { BioGroup, BioItem } from '../components/bio'
import Section from '../components/section'
import {
  IoLogoGithub,
  IoLogoInstagram,
  IoMailOutline,
  IoTrophyOutline,
  IoSparklesOutline,
  IoCodeSlashOutline,
  IoLanguageOutline
} from 'react-icons/io5'

const ProfileImage = chakra('img', {
  shouldForwardProp: prop =>
    ['width', 'height', 'src', 'alt', 'loading'].includes(prop)
})

const SectionLabel = ({ step, title }) => {
  const stepColor = useColorModeValue('teal.600', 'teal.200')
  return (
    <Box mb={4}>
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
  )
}

const SkillPill = ({ icon, icons, label, cardBg, cardBorder }) => (
  <HStack
    px={3}
    py={2}
    borderRadius="md"
    bg={cardBg}
    borderWidth="1px"
    borderColor={cardBorder}
    spacing={2}
  >
    {icons ? (
      <HStack spacing={1}>
        {icons.map(item => (
          <Box
            key={item.alt}
            as="img"
            src={item.src}
            alt={item.alt}
            w="18px"
            h="18px"
          />
        ))}
      </HStack>
    ) : icon ? (
      <Box as="img" src={icon} alt={label} w="18px" h="18px" />
    ) : null}
    <Text fontSize="sm" fontWeight="medium">
      {label}
    </Text>
  </HStack>
)

const Home = () => {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''
  const cardBg = useColorModeValue('whiteAlpha.700', 'whiteAlpha.100')
  const subtleBg = useColorModeValue('blackAlpha.50', 'whiteAlpha.50')
  const cardBorder = useColorModeValue('blackAlpha.100', 'whiteAlpha.200')
  const subTextColor = useColorModeValue('gray.600', 'whiteAlpha.700')
  const accentColor = useColorModeValue('teal.600', 'teal.200')

  return (
    <Container maxW="660px">
      {/* 01 · INTRO */}
      <Box
        borderRadius="lg"
        mb={6}
        px={4}
        py={3}
        textAlign="center"
        bg={useColorModeValue('whiteAlpha.600', 'whiteAlpha.200')}
        borderWidth="1px"
        borderColor={cardBorder}
        css={{ backdropFilter: 'blur(10px)' }}
      >
        <Text fontWeight="bold" fontSize="sm" color={accentColor}>
          Language &times; AI &times; Software Engineering
        </Text>
        <Text fontSize="xs" color={subTextColor} mt={0.5}>
          Exploring the intersection of human language and technology.
        </Text>
      </Box>

      {/* 프로필 헤더 */}
      <Box display={{ md: 'flex' }} alignItems="center" mb={5}>
        <Box flexGrow={1}>
          <Heading as="h2" variant="page-title">
            김예원{' '}
            <Text
              as="span"
              fontSize="xl"
              fontWeight="normal"
              color={subTextColor}
            >
              Yewon Kim
            </Text>
          </Heading>
          <Text mt={1.5} fontSize="sm" fontWeight="medium" lineHeight="1.7">
            한국외국어대학교 ELLT(English Linguistics &amp; Language
            Technology)학과 · 컴퓨터공학부 이중전공
          </Text>
          <Text fontSize="sm" color={subTextColor}>
            교직이수 (중등영어교사 2급 과정)
          </Text>
        </Box>

        <Box
          flexShrink={0}
          mt={{ base: 4, md: 0 }}
          ml={{ md: 6 }}
          textAlign="center"
        >
          <Box
            borderColor={useColorModeValue('whiteAlpha.900', 'whiteAlpha.800')}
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
              src={`${basePath}/me.jpg?v=2`}
              alt="김예원 프로필 사진"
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

      {/* 인트로 요약 및 3대 정체성 축 */}
      <Box mb={8}>
        <Text fontSize="sm" lineHeight="1.8" color={subTextColor} mb={4}>
          안녕하세요. 한국외국어대학교 ELLT학과에 재학 중인 김예원입니다. 언어와
          기술이 만나는 지점에 관심을 가지고 자연어처리(NLP), 음성 인공지능, 웹
          개발 및 컴퓨터 시스템 분야를 탐구하고 있습니다. 새로운 기술을 배우는 데
          그치지 않고 직접 문제를 정의하고 해결 방법을 구현하는 경험을 쌓아가고
          있습니다.
        </Text>

        <SimpleGrid columns={{ base: 1, sm: 3 }} spacing={3} mb={5}>
          <Box
            p={3.5}
            borderRadius="lg"
            bg={cardBg}
            borderWidth="1px"
            borderColor={cardBorder}
            css={{ backdropFilter: 'blur(6px)' }}
          >
            <HStack color={accentColor} mb={1} spacing={1.5}>
              <IoLanguageOutline />
              <Text fontWeight="bold" fontSize="sm">
                Language
              </Text>
            </HStack>
            <Text fontSize="xs" color={subTextColor}>
              ELLT · Linguistics · Localization
            </Text>
          </Box>

          <Box
            p={3.5}
            borderRadius="lg"
            bg={cardBg}
            borderWidth="1px"
            borderColor={cardBorder}
            css={{ backdropFilter: 'blur(6px)' }}
          >
            <HStack color={accentColor} mb={1} spacing={1.5}>
              <IoSparklesOutline />
              <Text fontWeight="bold" fontSize="sm">
                AI &amp; Data
              </Text>
            </HStack>
            <Text fontSize="xs" color={subTextColor}>
              NLP · Speech AI · Machine Learning
            </Text>
          </Box>

          <Box
            p={3.5}
            borderRadius="lg"
            bg={cardBg}
            borderWidth="1px"
            borderColor={cardBorder}
            css={{ backdropFilter: 'blur(6px)' }}
          >
            <HStack color={accentColor} mb={1} spacing={1.5}>
              <IoCodeSlashOutline />
              <Text fontWeight="bold" fontSize="sm">
                Engineering
              </Text>
            </HStack>
            <Text fontSize="xs" color={subTextColor}>
              Web · Backend · Systems
            </Text>
          </Box>
        </SimpleGrid>

        <HStack justify="center" spacing={3}>
          <Button
            as="a"
            href="https://github.com/kimyewon25"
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
            href="mailto:kyw6711@hufs.ac.kr"
            leftIcon={<EmailIcon />}
            colorScheme="teal"
            size="sm"
          >
            Contact Me
          </Button>
        </HStack>
      </Box>

      {/* 02 · ABOUT */}
      <Section id="about" delay={0.1}>
        <SectionLabel step="02 · ABOUT" title="Who I Am" />
        <Paragraph>
          저의 관심은 <strong>언어</strong>에서 시작되었습니다. 영어학과
          언어기술(ELLT)을 공부하며 인간의 언어를 컴퓨터가 어떻게 이해하고 처리할
          수 있는지에 매력을 느꼈고, 이를 계기로 인공지능과 컴퓨터공학 분야까지
          학습 영역을 확장했습니다.
        </Paragraph>
        <Box mt={3}>
          <Paragraph>
            비원어민 발음 자동 평가 모델 개발, 데이터·감성 분석 웹 애플리케이션
            구현, 운영체제 커널 분석 등 서로 다른 층위의 프로젝트를 경험하며
            소프트웨어가 동작하는 원리를 이해하고 실제 결과물로 구현하는 과정의
            중요성을 배웠습니다. 현재는 NLP·음성 AI를 비롯해 백엔드 및 소프트웨어
            엔지니어링 역량을 꾸준히 발전시키고 있습니다.
          </Paragraph>
        </Box>

        {/* Technical Interests */}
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
            <Box>
              <Text fontWeight="bold" mb={0.5}>
                Artificial Intelligence
              </Text>
              <Text color={subTextColor}>
                Natural Language Processing, Speech Recognition, Machine
                Learning
              </Text>
            </Box>
            <Box>
              <Text fontWeight="bold" mb={0.5}>
                Software Development
              </Text>
              <Text color={subTextColor}>
                Web Development, Backend Development, API Integration
              </Text>
            </Box>
            <Box>
              <Text fontWeight="bold" mb={0.5}>
                Computer Science
              </Text>
              <Text color={subTextColor}>
                Object-Oriented Programming, Operating Systems, Database
                Systems, Computer Networks
              </Text>
            </Box>
            <Box>
              <Text fontWeight="bold" mb={0.5}>
                Language Technology
              </Text>
              <Text color={subTextColor}>
                English Linguistics, Pronunciation Assessment, Localization
              </Text>
            </Box>
          </SimpleGrid>

          <Divider my={3.5} />

          <Text fontWeight="bold" fontSize="sm" mb={2} color={accentColor}>
            Education &amp; Relevant Coursework
          </Text>
          <Text fontSize="xs" fontWeight="medium" mb={2}>
            Hankuk University of Foreign Studies (HUFS) — ELLT &amp; Computer
            Science and Engineering
          </Text>
          <Flex wrap="wrap" gap={1.5}>
            {[
              'English Linguistics & Language Technology',
              'Web Programming',
              'Object-Oriented Programming',
              'Operating Systems',
              'Database Systems',
              'Computer Networks'
            ].map(course => (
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
      </Section>

      {/* 03 · PROJECTS */}
      <Section id="projects" delay={0.18}>
        <SectionLabel step="03 · PROJECTS" title="What I've Built" />
        <Stack spacing={4}>
          {/* Project 01: LOPE / APPLES */}
          <Box
            p={5}
            borderRadius="lg"
            bg={cardBg}
            borderWidth="1px"
            borderColor={cardBorder}
            css={{ backdropFilter: 'blur(6px)' }}
          >
            <Flex
              align="center"
              justify="space-between"
              wrap="wrap"
              gap={2}
              mb={2}
            >
              <HStack spacing={2} wrap="wrap">
                <Badge colorScheme="teal" px={2} py={0.5} borderRadius="md">
                  01 · 대상 (Grand Prize)
                </Badge>
                <Badge variant="subtle" colorScheme="purple">
                  Speech AI &amp; NLP
                </Badge>
              </HStack>
              <HStack spacing={1} fontSize="xs" color={subTextColor}>
                <IoTrophyOutline />
                <Text>HUFS Lingua Texpo · Innovation Track (APPLES)</Text>
              </HStack>
            </Flex>

            <Heading as="h4" size="md" mt={1} mb={1}>
              LOPE — Automated Pronunciation Assessment
            </Heading>
            <Text fontWeight="semibold" fontSize="sm" color={accentColor} mb={3}>
              비원어민 영어 학습자를 위한 발음 자동 평가 모델 개발
            </Text>

            <UnorderedList
              spacing={1.5}
              fontSize="sm"
              color={subTextColor}
              pl={1}
              mb={3}
            >
              <ListItem>
                <strong>L2-ARCTIC</strong> 음성 데이터셋 활용 (24명 화자, 약
                27.1시간, 26,867개 발화 데이터 분석)
              </ListItem>
              <ListItem>
                <strong>Wav2Vec2</strong> 및 <strong>Transformer</strong> 기반
                음성인식·발음 평가 모델 구성
              </ListItem>
              <ListItem>
                <strong>PER(Phoneme Error Rate)</strong>,{' '}
                <strong>Levenshtein Distance</strong>, <strong>CTC</strong>를
                활용한 정량 평가 및 오류 분석
              </ListItem>
              <ListItem>
                학회 APPLES 프로젝트로 수행하여 대회 <strong>대상</strong> 수상
              </ListItem>
            </UnorderedList>

            <Flex wrap="wrap" gap={1.5}>
              {[
                'Python',
                'Wav2Vec2',
                'Transformer',
                'CTC',
                'PER',
                'L2-ARCTIC'
              ].map(tag => (
                <Badge
                  key={tag}
                  bg={subtleBg}
                  fontSize="11px"
                  px={2}
                  py={0.5}
                  borderRadius="md"
                  textTransform="none"
                >
                  {tag}
                </Badge>
              ))}
            </Flex>
          </Box>

          {/* Project 02: Moana */}
          <Box
            p={5}
            borderRadius="lg"
            bg={cardBg}
            borderWidth="1px"
            borderColor={cardBorder}
            css={{ backdropFilter: 'blur(6px)' }}
          >
            <Flex
              align="center"
              justify="space-between"
              wrap="wrap"
              gap={2}
              mb={2}
            >
              <HStack spacing={2}>
                <Badge colorScheme="teal" px={2} py={0.5} borderRadius="md">
                  02 · Full-Stack Web App
                </Badge>
                <Badge variant="subtle" colorScheme="green">
                  Deployed
                </Badge>
              </HStack>
            </Flex>

            <Heading as="h4" size="md" mt={1} mb={1}>
              Moana — YouTube Comment Sentiment Analysis
            </Heading>
            <Text fontWeight="semibold" fontSize="sm" color={accentColor} mb={3}>
              YouTube 댓글 수집 및 AI 기반 감성 분석·시각화 웹 애플리케이션
            </Text>

            <UnorderedList
              spacing={1.5}
              fontSize="sm"
              color={subTextColor}
              pl={1}
              mb={3}
            >
              <ListItem>
                <strong>YouTube API</strong> 기반 댓글 데이터 수집 및{' '}
                <strong>FastAPI</strong> 백엔드 서버 구축
              </ListItem>
              <ListItem>
                <strong>Next.js</strong> 프론트엔드 구현 및{' '}
                <strong>Gemini API</strong>를 활용한 긍정·부정 댓글 분류, 감성
                점수 산출
              </ListItem>
              <ListItem>
                감성 분포 결과 시각화 및 주요 키워드 기반{' '}
                <strong>워드클라우드</strong> 구현
              </ListItem>
            </UnorderedList>

            <HStack spacing={2} mb={3} wrap="wrap">
              <Button
                as="a"
                href="https://youtube-pan-web-gray.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                size="xs"
                colorScheme="teal"
                rightIcon={<ExternalLinkIcon />}
              >
                Live Demo
              </Button>
              <Button
                as="a"
                href="https://youtube-pan-api.onrender.com"
                target="_blank"
                rel="noopener noreferrer"
                size="xs"
                variant="outline"
                colorScheme="teal"
                rightIcon={<ExternalLinkIcon />}
              >
                Backend API
              </Button>
            </HStack>

            <Flex wrap="wrap" gap={1.5}>
              {[
                'Python',
                'FastAPI',
                'Next.js',
                'YouTube API',
                'Gemini API'
              ].map(tag => (
                <Badge
                  key={tag}
                  bg={subtleBg}
                  fontSize="11px"
                  px={2}
                  py={0.5}
                  borderRadius="md"
                  textTransform="none"
                >
                  {tag}
                </Badge>
              ))}
            </Flex>
          </Box>

          {/* Project 03: Pintos */}
          <Box
            p={5}
            borderRadius="lg"
            bg={cardBg}
            borderWidth="1px"
            borderColor={cardBorder}
            css={{ backdropFilter: 'blur(6px)' }}
          >
            <HStack spacing={2} mb={2}>
              <Badge colorScheme="teal" px={2} py={0.5} borderRadius="md">
                03 · Systems Programming
              </Badge>
              <Badge variant="subtle" colorScheme="orange">
                OS Kernel
              </Badge>
            </HStack>

            <Heading as="h4" size="md" mt={1} mb={1}>
              Pintos — Operating System Implementation
            </Heading>
            <Text fontWeight="semibold" fontSize="sm" color={accentColor} mb={3}>
              운영체제 내부 구조 및 커널 스레드 스케줄링·동기화 탐구
            </Text>

            <UnorderedList
              spacing={1.5}
              fontSize="sm"
              color={subTextColor}
              pl={1}
              mb={3}
            >
              <ListItem>
                <strong>Docker · Ubuntu(Linux) · QEMU</strong> 환경에서 커널 빌드
                및 테스트 환경 구축
              </ListItem>
              <ListItem>
                <strong>C</strong> 기반 커널 코드 분석·수정 및 Thread
                Scheduling, Synchronization(Semaphore, Thread State) 원리 탐구
              </ListItem>
              <ListItem>
                <strong>Alarm Clock</strong> 및 <strong>MLFQS</strong> 스케줄링
                테스트 수행·결과 검증
              </ListItem>
            </UnorderedList>

            <Flex wrap="wrap" gap={1.5}>
              {['C', 'Linux', 'Ubuntu', 'Docker', 'QEMU'].map(tag => (
                <Badge
                  key={tag}
                  bg={subtleBg}
                  fontSize="11px"
                  px={2}
                  py={0.5}
                  borderRadius="md"
                  textTransform="none"
                >
                  {tag}
                </Badge>
              ))}
            </Flex>
          </Box>

          {/* Project 04: Mischief */}
          <Box
            p={5}
            borderRadius="lg"
            bg={cardBg}
            borderWidth="1px"
            borderColor={cardBorder}
            css={{ backdropFilter: 'blur(6px)' }}
          >
            <HStack spacing={2} mb={2}>
              <Badge colorScheme="teal" px={2} py={0.5} borderRadius="md">
                04 · Web Programming
              </Badge>
              <Badge variant="subtle" colorScheme="yellow">
                Frontend Design
              </Badge>
            </HStack>

            <Heading as="h4" size="md" mt={1} mb={1}>
              Mischief — Harry Potter Themed Website
            </Heading>
            <Text fontWeight="semibold" fontSize="sm" color={accentColor} mb={3}>
              Harry Potter 세계관 모티브 웹사이트 기획 및 구현
            </Text>

            <UnorderedList
              spacing={1.5}
              fontSize="sm"
              color={subTextColor}
              pl={1}
              mb={3}
            >
              <ListItem>
                기존 <em>The Marauder&apos;s Map</em> 콘셉트를{' '}
                <strong>Mischief</strong> 테마로 발전시켜 기획 및 디자인
              </ListItem>
              <ListItem>
                시맨틱 <strong>HTML</strong> 구조 설계 및{' '}
                <strong>CSS · JavaScript</strong> 기반 레이아웃·디자인 개선
              </ListItem>
              <ListItem>
                테마 이미지·자체 리소스 구성 및 <strong>Git / GitHub</strong>을
                활용한 소스 코드 관리
              </ListItem>
            </UnorderedList>

            <Flex wrap="wrap" gap={1.5}>
              {['HTML', 'CSS', 'JavaScript', 'Git', 'GitHub'].map(tag => (
                <Badge
                  key={tag}
                  bg={subtleBg}
                  fontSize="11px"
                  px={2}
                  py={0.5}
                  borderRadius="md"
                  textTransform="none"
                >
                  {tag}
                </Badge>
              ))}
            </Flex>
          </Box>
        </Stack>
      </Section>

      {/* 04 · SKILLS & CERTIFICATIONS */}
      <Section id="skills" delay={0.24}>
        <SectionLabel step="04 · SKILLS" title="Technical Skills" />

        <Stack spacing={4}>
          {/* Programming Languages */}
          <Box>
            <Text fontSize="xs" fontWeight="bold" color={subTextColor} mb={2}>
              Programming Languages
            </Text>
            <Flex wrap="wrap" gap={2}>
              <SkillPill
                icon={`${basePath}/icons/python.svg`}
                label="Python"
                cardBg={cardBg}
                cardBorder={cardBorder}
              />
              <SkillPill
                icon={`${basePath}/icons/java.svg`}
                label="Java"
                cardBg={cardBg}
                cardBorder={cardBorder}
              />
              <SkillPill
                icons={[
                  { src: `${basePath}/icons/html5.svg`, alt: 'HTML5' },
                  { src: `${basePath}/icons/css3.svg`, alt: 'CSS3' },
                  { src: `${basePath}/icons/javascript.svg`, alt: 'JS' }
                ]}
                label="HTML, CSS, JS"
                cardBg={cardBg}
                cardBorder={cardBorder}
              />
              <SkillPill
                icon={`${basePath}/icons/c.svg`}
                label="C"
                cardBg={cardBg}
                cardBorder={cardBorder}
              />
              <SkillPill
                icon={`${basePath}/icons/php.svg`}
                label="PHP"
                cardBg={cardBg}
                cardBorder={cardBorder}
              />
              <SkillPill
                icon={`${basePath}/icons/sql.svg`}
                label="SQL"
                cardBg={cardBg}
                cardBorder={cardBorder}
              />
            </Flex>
          </Box>

          {/* Frameworks & Tools */}
          <Box>
            <Text fontSize="xs" fontWeight="bold" color={subTextColor} mb={2}>
              Frameworks &amp; Tools
            </Text>
            <Flex wrap="wrap" gap={2}>
              <SkillPill
                icon={`${basePath}/icons/fastapi.svg`}
                label="FastAPI"
                cardBg={cardBg}
                cardBorder={cardBorder}
              />
              <SkillPill
                icon={`${basePath}/icons/nextjs.svg`}
                label="Next.js"
                cardBg={cardBg}
                cardBorder={cardBorder}
              />
              <SkillPill
                icon={`${basePath}/icons/git.svg`}
                label="Git & GitHub"
                cardBg={cardBg}
                cardBorder={cardBorder}
              />
              <SkillPill
                icon={`${basePath}/icons/docker.svg`}
                label="Docker"
                cardBg={cardBg}
                cardBorder={cardBorder}
              />
              <SkillPill
                icon={`${basePath}/icons/sql.svg`}
                label="PostgreSQL"
                cardBg={cardBg}
                cardBorder={cardBorder}
              />
              <SkillPill
                icon={`${basePath}/icons/ubuntu.svg`}
                label="Linux / Ubuntu"
                cardBg={cardBg}
                cardBorder={cardBorder}
              />
              <SkillPill
                label="QEMU"
                cardBg={cardBg}
                cardBorder={cardBorder}
              />
            </Flex>
          </Box>

          {/* AI & Data */}
          <Box>
            <Text fontSize="xs" fontWeight="bold" color={subTextColor} mb={2}>
              AI &amp; Data
            </Text>
            <Flex wrap="wrap" gap={2}>
              {[
                'Wav2Vec2',
                'Transformer',
                'Gemini API',
                'Speech Data Processing',
                'Sentiment Analysis'
              ].map(skill => (
                <SkillPill
                  key={skill}
                  label={skill}
                  cardBg={cardBg}
                  cardBorder={cardBorder}
                />
              ))}
            </Flex>
          </Box>

          {/* Certifications */}
          <Box pt={2}>
            <Text fontSize="xs" fontWeight="bold" color={subTextColor} mb={2}>
              Certifications &amp; Proficiency
            </Text>
            <SimpleGrid columns={{ base: 1, sm: 3 }} spacing={3}>
              <Box
                p={4}
                borderRadius="lg"
                bg={cardBg}
                borderWidth="1px"
                borderColor={cardBorder}
              >
                <Badge colorScheme="teal" mb={2}>
                  Database
                </Badge>
                <Text fontWeight="bold">SQLD</Text>
                <Text fontSize="xs" color={subTextColor} mt={1}>
                  SQL 개발자 국가공인 자격
                </Text>
              </Box>

              <Box
                p={4}
                borderRadius="lg"
                bg={cardBg}
                borderWidth="1px"
                borderColor={cardBorder}
              >
                <Badge colorScheme="teal" mb={2}>
                  Network
                </Badge>
                <Text fontWeight="bold">네트워크관리사 2급</Text>
                <Text fontSize="xs" color={subTextColor} mt={1}>
                  국가공인 자격증
                </Text>
              </Box>

              <Box
                p={4}
                borderRadius="lg"
                bg={cardBg}
                borderWidth="1px"
                borderColor={cardBorder}
              >
                <Badge colorScheme="purple" mb={2}>
                  English
                </Badge>
                <Text fontWeight="bold">TOEIC 945</Text>
                <Text fontSize="xs" color={subTextColor} mt={1}>
                  공인어학성적
                </Text>
              </Box>
            </SimpleGrid>
          </Box>
        </Stack>
      </Section>

      {/* 05 · ACTIVITIES & LEADERSHIP */}
      <Section id="activities" delay={0.28}>
        <SectionLabel
          step="05 · ACTIVITIES"
          title="Beyond Coding &amp; Leadership"
        />
        <Stack spacing={4}>
          <Box
            p={5}
            borderRadius="lg"
            bg={cardBg}
            borderWidth="1px"
            borderColor={cardBorder}
          >
            <Flex
              justify="space-between"
              align="baseline"
              wrap="wrap"
              gap={2}
              mb={2}
            >
              <Heading as="h4" size="sm">
                HUFS ELLT 학생회 — 홍보국장 (Head of Public Relations Bureau)
              </Heading>
              <Badge colorScheme="teal" variant="subtle">
                2년차 활동 · 현 홍보국장
              </Badge>
            </Flex>
            <UnorderedList spacing={1.5} fontSize="sm" color={subTextColor} pl={1}>
              <ListItem>
                학생회 홍보국 부서 운영 총괄, 국원 모집 및 면접 질문 기획
              </ListItem>
              <ListItem>
                학과 행사·학생회 활동 홍보, 카드뉴스 및 온라인 홍보 콘텐츠 기획·제작
              </ListItem>
              <ListItem>
                사물함 대여, 시험 간식 행사 등 학과 공지 제작 및 홍보 일정 관리
              </ListItem>
            </UnorderedList>
          </Box>

          <Box
            p={5}
            borderRadius="lg"
            bg={cardBg}
            borderWidth="1px"
            borderColor={cardBorder}
          >
            <Flex
              justify="space-between"
              align="baseline"
              wrap="wrap"
              gap={2}
              mb={2}
            >
              <Heading as="h4" size="sm">
                APPLES — 언어학/언어공학 학회 운영진 (Executive Member)
              </Heading>
              <Badge colorScheme="purple" variant="subtle">
                2025
              </Badge>
            </Flex>
            <UnorderedList spacing={1.5} fontSize="sm" color={subTextColor} pl={1}>
              <ListItem>
                학회 운영진 활동 및 영어대학 축제 학회 부스 기획·운영
              </ListItem>
              <ListItem>
                영어 발음 평가 자동화 모델(LOPE) 프로젝트 수행 및{' '}
                <strong>HUFS Lingua Texpo 대상</strong> 수상
              </ListItem>
              <ListItem>
                음성 데이터 분석, AI 모델 연구 및 팀 프로젝트 협업 경험
              </ListItem>
            </UnorderedList>
          </Box>

          <Box
            p={5}
            borderRadius="lg"
            bg={cardBg}
            borderWidth="1px"
            borderColor={cardBorder}
          >
            <Heading as="h4" size="sm" mb={2}>
              Beyond Technology &amp; Linguistic Interests
            </Heading>
            <Text fontSize="sm" lineHeight="1.8" color={subTextColor}>
              기술적 역량뿐 아니라 다양한 사람들과 협업하며 아이디어를 실제
              결과물로 발전시키는 과정을 중요하게 생각합니다. 영어 문장·표현의
              자연스러움과 콘텐츠 현지화(Localization, AAA 게임 영어 현지화 에디터
              지원 준비 등), 스페인어 학습에도 꾸준한 관심을 가지고 있으며,
              언어와 인공지능·소프트웨어 기술을 연결해 실질적인 문제를 해결하는
              개발자로 성장하고자 합니다.
            </Text>
          </Box>
        </Stack>
      </Section>

      {/* 06 · JOURNEY */}
      <Section id="journey" delay={0.32}>
        <SectionLabel step="06 · JOURNEY" title="My Growth" />
        <Box>
          <BioGroup year="Step 01">
            <BioItem>
              <strong>Language &amp; Linguistics</strong> — 한국외국어대학교
              ELLT학과 진학 및 교직이수(중등영어 2급), 언어 구조와 표현에 대한
              탐구 시작
            </BioItem>
          </BioGroup>
          <BioGroup year="Step 02">
            <BioItem>
              <strong>Bridging Language &amp; AI</strong> — 언어공학 학회 APPLES
              운영진 활동 및 음성 AI 기반 발음 자동 평가 모델(LOPE) 연구로{' '}
              <strong>대상</strong> 수상
            </BioItem>
          </BioGroup>
          <BioGroup year="Step 03">
            <BioItem>
              <strong>Full-Stack &amp; Leadership</strong> — 컴퓨터공학부
              이중전공, AI 웹 서비스(Moana) 풀스택 구현·배포 및 ELLT 학생회
              홍보국장 역임
            </BioItem>
          </BioGroup>
          <BioGroup year="Step 04">
            <BioItem>
              <strong>CS Core &amp; Systems</strong> — 운영체제 커널(Pintos),
              데이터베이스(SQLD), 네트워크(네트워크관리사 2급) 등 컴퓨터과학 기반
              기술 심화 탐구 중
            </BioItem>
          </BioGroup>
        </Box>
      </Section>

      {/* 07 · CONTACT */}
      <Section id="contact" delay={0.36}>
        <SectionLabel step="07 · CONTACT" title="Let's Connect" />
        <List spacing={1}>
          <ListItem>
            <Link
              href="https://github.com/kimyewon25"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                variant="ghost"
                colorScheme="teal"
                leftIcon={<IoLogoGithub />}
              >
                @kimyewon25
              </Button>
            </Link>
          </ListItem>
          <ListItem>
            <Link href="mailto:kyw6711@hufs.ac.kr">
              <Button
                variant="ghost"
                colorScheme="teal"
                leftIcon={<IoMailOutline />}
              >
                kyw6711@hufs.ac.kr
              </Button>
            </Link>
          </ListItem>
          <ListItem>
            <Link
              href="https://www.instagram.com/ye.onia"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                variant="ghost"
                colorScheme="teal"
                leftIcon={<IoLogoInstagram />}
              >
                @ye.onia
              </Button>
            </Link>
          </ListItem>
        </List>

        <Box mt={6} pt={4} borderTopWidth="1px" borderColor={cardBorder}>
          <Text fontSize="xs" fontWeight="bold" color={accentColor}>
            Kim Yewon | HUFS ELLT &amp; CSE
          </Text>
          <Text fontSize="xs" color={subTextColor}>
            Language &times; AI &times; Software Engineering
          </Text>
        </Box>
      </Section>
    </Container>
  )
}

export default Home
