import {
  Link,
  Container,
  Heading,
  Box,
  Button,
  List,
  ListItem,
  Badge,
  Flex,
  Text,
  SimpleGrid,
  useColorModeValue,
  chakra,
} from "@chakra-ui/react";
import { EmailIcon } from "@chakra-ui/icons";
import Paragraph from "../components/paragraph";
import { BioGroup, BioItem } from "../components/bio";
import Section from "../components/section";
import {
  IoLogoInstagram,
  IoMailOutline,
  IoTrophyOutline,
} from "react-icons/io5";

const ProfileImage = chakra("img", {
  shouldForwardProp: (prop) =>
    ["width", "height", "src", "alt", "loading"].includes(prop),
});

const Home = () => {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const cardBg = useColorModeValue("whiteAlpha.600", "whiteAlpha.100");
  const cardBorder = useColorModeValue("blackAlpha.100", "whiteAlpha.200");
  const subTextColor = useColorModeValue("gray.600", "whiteAlpha.700");

  return (
    <Container maxW="container.sm">
      {/* 상단 인사 배너 */}
      <Box
        borderRadius="lg"
        mb={6}
        p={3}
        textAlign="center"
        bg={useColorModeValue("whiteAlpha.500", "whiteAlpha.200")}
        css={{ backdropFilter: "blur(10px)" }}
      >
        안녕하세요! 언어학과 컴퓨터공학의 접점을 탐구하는 김예원입니다
      </Box>

      {/* 프로필 헤더 (이름, 전공 요약, me.jpg 사진) */}
      <Box display={{ md: "flex" }} alignItems="center" mb={6}>
        <Box flexGrow={1}>
          <Heading as="h2" variant="page-title">
            김예원{" "}
            <Text
              as="span"
              fontSize="xl"
              fontWeight="normal"
              color={subTextColor}
            >
              Yewon Kim
            </Text>
          </Heading>
          <Text mt={1} fontSize="sm" lineHeight="1.7">
            한국외국어대학교 ELLT학과 · 컴퓨터공학부 이중전공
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
            borderColor={useColorModeValue("whiteAlpha.900", "whiteAlpha.800")}
            borderWidth={2}
            borderStyle="solid"
            w="105px"
            h="105px"
            display="inline-block"
            borderRadius="full"
            overflow="hidden"
            boxShadow="md"
          >
            <ProfileImage
              src={`${basePath}/me.jpg`}
              alt="김예원 프로필 사진"
              width="105"
              height="105"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center 22%",
              }}
            />
          </Box>
        </Box>
      </Box>

      {/* 소개 (About) 섹션 */}
      <Section id="about" delay={0.1}>
        <Heading as="h3" variant="section-title">
          About
        </Heading>
        <Paragraph>
          한국외국어대학교에서{" "}
          <strong>
            ELLT(English Linguistics &amp; Language Technology)학과
          </strong>
          를 전공하고, <strong>컴퓨터공학부</strong> 이중전공 및{" "}
          <strong>중등영어교사 2급 교직이수</strong> 과정을 함께 밟고 있습니다.
          언어학·영어교육적 시각과 소프트웨어·AI 기술을 결합하여 학습자에게
          실질적인 도움을 줄 수 있는 언어공학 연구와 프로젝트에 깊은 관심을
          가지고 있습니다. 또한 학회 운영진 및 학과 학생회 활동을 통해 기획과
          소통, 협업의 가치를 현장에서 실천하고 있습니다.
        </Paragraph>
        <Box align="center" my={4}>
          <Button
            as="a"
            href="mailto:kyw6711@hufs.ac.kr"
            leftIcon={<EmailIcon />}
            colorScheme="teal"
          >
            Contact Me
          </Button>
        </Box>
      </Section>

      {/* 약력 및 대내외 활동 (Bio & Activities) 섹션 */}
      <Section id="bio" delay={0.2}>
        <Heading as="h3" variant="section-title">
          Bio &amp; Activities
        </Heading>

        <BioGroup year="현재">
          <BioItem>한국외국어대학교 ELLT학과 재학</BioItem>
          <BioItem>컴퓨터공학부 이중전공</BioItem>
          <BioItem>교직이수 (중등영어교사 2급 과정)</BioItem>
          <BioItem>
            한국외국어대학교 <strong>ELLT학과 학생회</strong> 2년차 활동 · 현{" "}
            <strong>홍보국 국장</strong>
          </BioItem>
        </BioGroup>

        <BioGroup year="2025">
          <BioItem>
            언어학/언어공학 학회 <strong>APPLES</strong> 운영진 (영어대학 축제
            부스 기획 및 운영)
          </BioItem>
          <BioItem>
            APPLES 주최 <strong>HUFS Lingua Texpo</strong> 대회 Innovation Track{" "}
            <strong>대상</strong> 수상
          </BioItem>
        </BioGroup>

        {/* 추후 이력 추가 시 아래 형식을 복사해서 사용하세요:
        <BioGroup year="2026">
          <BioItem>새로운 활동 내용을 한 줄씩 추가하세요.</BioItem>
        </BioGroup>
        */}
      </Section>

      {/* 대표 프로젝트 및 수상 (Featured Project) 섹션 */}
      <Section id="projects" delay={0.25}>
        <Heading as="h3" variant="section-title">
          Featured Project
        </Heading>
        <Box
          p={5}
          borderRadius="lg"
          bg={cardBg}
          borderWidth="1px"
          borderColor={cardBorder}
          css={{ backdropFilter: "blur(6px)" }}
        >
          <Flex
            align="center"
            justify="space-between"
            wrap="wrap"
            gap={2}
            mb={2}
          >
            <Flex align="center" gap={2}>
              <Badge colorScheme="teal" px={2} py={0.5} borderRadius="md">
                2025 · 대상 (Grand Prize)
              </Badge>
              <Badge variant="subtle" colorScheme="purple">
                Innovation Track
              </Badge>
            </Flex>
            <Flex align="center" gap={1} fontSize="xs" color={subTextColor}>
              <IoTrophyOutline />
              <Text>HUFS Lingua Texpo (APPLES 주최)</Text>
            </Flex>
          </Flex>

          <Heading as="h4" size="md" mt={2} mb={1}>
            LOPE Project
          </Heading>
          <Text fontWeight="semibold" fontSize="sm" color="teal.400" mb={2}>
            비원어민 영어 학습자를 위한 발음 자동 평가 모델
          </Text>
          <Text fontSize="sm" lineHeight="1.75" color={subTextColor}>
            언어학/언어공학 학회 APPLES가 주최한 HUFS Lingua Texpo 대회의
            Innovation Track에서 비원어민 영어 학습자의 발음을 자동으로
            분석·평가하는 모델 연구를 수행하여 <strong>대상</strong>을
            수상했습니다.
          </Text>
        </Box>
        {/* 추후 다른 프로젝트를 추가할 때 위 Box 블록을 복사해서 아래에 이어 붙일 수 있습니다. */}
      </Section>

      {/* 사용 가능 언어 (Language) 섹션 */}
      <Section id="language" delay={0.28}>
        <Heading as="h3" variant="section-title">
          Language
        </Heading>
        <SimpleGrid columns={{ base: 1, sm: 3 }} spacing={3}>
          <Box
            p={4}
            borderRadius="lg"
            bg={cardBg}
            borderWidth="1px"
            borderColor={cardBorder}
            css={{ backdropFilter: "blur(6px)" }}
          >
            <Flex align="center" gap={2} mb={3} h="32px">
              <Box
                as="img"
                src={`${basePath}/icons/html5.svg`}
                alt="HTML5"
                w="28px"
                h="28px"
              />
              <Box
                as="img"
                src={`${basePath}/icons/css3.svg`}
                alt="CSS3"
                w="28px"
                h="28px"
              />
              <Box
                as="img"
                src={`${basePath}/icons/javascript.svg`}
                alt="JavaScript"
                w="28px"
                h="28px"
              />
            </Flex>
            <Text fontWeight="bold">HTML, CSS, JS</Text>
            <Text fontSize="xs" color={subTextColor} mt={1}>
              Web Frontend
            </Text>
          </Box>

          <Box
            p={4}
            borderRadius="lg"
            bg={cardBg}
            borderWidth="1px"
            borderColor={cardBorder}
            css={{ backdropFilter: "blur(6px)" }}
          >
            <Flex align="center" mb={3} h="32px">
              <Box
                as="img"
                src={`${basePath}/icons/java.svg`}
                alt="Java"
                w="30px"
                h="30px"
              />
            </Flex>
            <Text fontWeight="bold">Java</Text>
            <Text fontSize="xs" color={subTextColor} mt={1}>
              Object-Oriented
            </Text>
          </Box>

          <Box
            p={4}
            borderRadius="lg"
            bg={cardBg}
            borderWidth="1px"
            borderColor={cardBorder}
            css={{ backdropFilter: "blur(6px)" }}
          >
            <Flex align="center" mb={3} h="32px">
              <Box
                as="img"
                src={`${basePath}/icons/python.svg`}
                alt="Python"
                w="30px"
                h="30px"
              />
            </Flex>
            <Text fontWeight="bold">Python</Text>
            <Text fontSize="xs" color={subTextColor} mt={1}>
              Data &amp; AI
            </Text>
          </Box>
        </SimpleGrid>
      </Section>

      {/* 자격증 및 어학 (Certifications) 섹션 */}
      <Section id="certifications" delay={0.3}>
        <Heading as="h3" variant="section-title">
          Certifications
        </Heading>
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
      </Section>

      {/* 소셜 및 연락처 (On the web) 섹션 */}
      <Section id="web" delay={0.35}>
        <Heading as="h3" variant="section-title">
          On the web
        </Heading>
        <List spacing={1}>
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
          {/* GitHub나 블로그 링크를 추가하고 싶다면 주석을 해제하세요:
          <ListItem>
            <Link href="https://github.com/본인아이디" target="_blank">
              <Button variant="ghost" colorScheme="teal">
                @본인아이디
              </Button>
            </Link>
          </ListItem>
          */}
        </List>
      </Section>
    </Container>
  );
};

export default Home;
