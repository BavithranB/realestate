import SectionHeading from '../components/SectionHeading'
import TestimonialCarousel from '../components/TestimonialCarousel'

function TestimonialsSection({ testimonials }) {
  return (
    <section className="bg-[#faf8f3] py-24 dark:bg-[#090909]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Testimonials"
          title="The trust of clients who value premium execution."
          description="Our reputation is built on clear communication, refined presentation, and dependable service long after project completion."
          align="center"
        />
        <div className="mt-14">
          <TestimonialCarousel testimonials={testimonials} />
        </div>
      </div>
    </section>
  )
}

export default TestimonialsSection
