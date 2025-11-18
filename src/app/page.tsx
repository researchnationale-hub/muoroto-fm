import { HeroSection } from '../components/HeroSection'
import { FeaturedShows } from '../components/FeaturedShows'
import { LatestArticles } from '../components/LatestArticles'
import { NowPlaying } from '../components/NowPlaying'
import { Frequencies } from '../components/Frequencies'

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <HeroSection />
      <NowPlaying />
      <FeaturedShows />
      <LatestArticles />
      <Frequencies />
    </main>
  )
}