import React from 'react';
import { ScrollReveal } from './ScrollReveal';

interface ContactCTAProps {
  email: string;
}

export function ContactCTA({ email }: ContactCTAProps) {
  return (
    <section
      className="scroll-mt-24 px-4 py-12 sm:px-6 md:scroll-mt-8 lg:px-8"
      id="contact"
    >
      <ScrollReveal className="mx-auto w-full max-w-3xl text-center">
        <h2 className="mb-4 text-xl font-bold text-toss-gray sm:text-2xl">Contact</h2>
        <p className="mb-6 text-toss-gray-muted">
          포트폴리오와 이력에 대해 더 이야기 나누고 싶으시면 편하게 연락 주세요.
        </p>
        <a
          href={`mailto:${email}`}
          className="inline-block rounded-md bg-toss px-6 py-3 font-medium text-white shadow-md transition hover:bg-toss-deep"
        >
          이메일 보내기
        </a>
      </ScrollReveal>
    </section>
  );
}
