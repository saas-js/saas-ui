import { Logo } from '@/components/logo'
import {
  Box,
  Container,
  Heading,
  SimpleGrid,
  Stack,
  Text,
} from '@chakra-ui/react'
import Link from 'next/link'

const getLinkTree = (saasUiUrl = '') => [
  {
    title: 'Resources',
    items: [
      { label: 'Affiliate program', href: '/affiliate' },
      {
        label: 'Documentation',
        href: `${saasUiUrl}/docs/getting-started/introduction`,
      },
      { label: 'Blog', href: `${saasUiUrl}/blog` },
      { label: 'Roadmap', href: 'https://roadmap.saas-ui.dev' },
      { label: 'Changelog', href: '/changelog' },
    ],
  },
  {
    title: 'Products',
    items: [
      {
        label: 'React components',
        href: `${saasUiUrl}/docs/components/overview`,
      },
      { label: 'Blocks', href: `${saasUiUrl}/blocks` },
      { label: 'StyleX blocks', href: 'https://stylexblocks.com' },
      { label: 'Figma UI kit', href: `${saasUiUrl}/figma` },
      { label: 'Starter kits', href: `${saasUiUrl}/starter-kits` },

      // Point each kit at its own page rather than the saas-js.com homepage.
      // These are sitewide links with exact-match anchor text, so they are the
      // main way saas-ui.dev's authority reaches the pages that need it.
      { label: 'Next.js starter kit', href: 'https://www.saas-js.com/nextjs' },
      {
        // saas-js.com/ is the TanStack Start kit; /tanstack-start now redirects
        // there, so link the canonical URL rather than spending a hop.
        label: 'Tanstack Start starter kit',
        href: 'https://www.saas-js.com',
      },
    ],
  },
  {
    title: 'Company',
    items: [
      { label: 'License', href: '/license' },
      { label: 'Privacy', href: '/privacy' },
      { label: 'Terms', href: '/terms' },
    ],
  },
]

/** See `HeaderSection` for `saasUiUrl`. */
export const FooterSection = ({ saasUiUrl = '' }: { saasUiUrl?: string }) => {
  const linkTree = getLinkTree(saasUiUrl)
  return (
    <footer role="contentinfo">
      <Container py="8" fontSize="sm">
        <Stack
          direction={{ base: 'column-reverse', md: 'row' }}
          justify="space-between"
          align="flex-start"
          gap="8"
        >
          <Stack align="flex-start" gap="4">
            <Logo />
            <Text color="fg.subtle">
              Crafted by Saas UI B.V. in the Netherlands &copy;{' '}
              {new Date().getFullYear()}
            </Text>
          </Stack>
          <SimpleGrid
            width="full"
            columns={{ base: 1, sm: 3 }}
            gap="10"
            maxW={{ md: '2xl' }}
            pb="20"
          >
            {linkTree.map((column) => (
              <Stack key={column.title} direction="column" gap="2.5">
                <Heading as="h5" size="md" fontWeight="medium">
                  {column.title}
                </Heading>
                {column.items.map((item) => (
                  <Box
                    key={item.label}
                    asChild
                    color="fg.subtle"
                    _hover={{ color: 'fg' }}
                  >
                    <Link href={item.href}>{item.label}</Link>
                  </Box>
                ))}
              </Stack>
            ))}
          </SimpleGrid>
        </Stack>
      </Container>
    </footer>
  )
}
