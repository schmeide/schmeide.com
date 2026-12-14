import { describe, expect, it } from "vitest";
import {
  faqPageJsonLd,
  organizationJsonLd,
  personJsonLd,
  serializeJsonLd,
} from "./structured-data";

describe("structured data", () => {
  it("builds a FAQPage from answered questions", () => {
    expect(faqPageJsonLd([{ question: "Why?", answer: "Because." }])).toEqual({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Why?",
          acceptedAnswer: { "@type": "Answer", text: "Because." },
        },
      ],
    });
  });

  it("builds a Person with only confirmed fields", () => {
    expect(personJsonLd({ name: "Ada" })).toEqual({
      "@type": "Person",
      name: "Ada",
    });
    expect(
      personJsonLd({
        name: "Ada",
        role: "Co-founder",
        bio: "Runs production systems.",
      }),
    ).toEqual({
      "@type": "Person",
      name: "Ada",
      jobTitle: "Co-founder",
      description: "Runs production systems.",
    });
  });

  it("builds an Organization and omits empty founders", () => {
    expect(
      organizationJsonLd({
        name: "Example",
        url: "https://example.com",
        description: "An example.",
      }),
    ).toEqual({
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Example",
      url: "https://example.com",
      description: "An example.",
    });
    expect(
      organizationJsonLd({
        name: "Example",
        url: "https://example.com",
        description: "An example.",
        founders: [],
      }),
    ).not.toHaveProperty("founder");
  });

  it("includes confirmed founders on Organization", () => {
    expect(
      organizationJsonLd({
        name: "Example",
        url: "https://example.com",
        description: "An example.",
        founders: [{ name: "Ada", role: "Co-founder" }],
      }),
    ).toMatchObject({
      "@type": "Organization",
      founder: [{ "@type": "Person", name: "Ada", jobTitle: "Co-founder" }],
    });
  });

  it("escapes angle brackets so the script tag cannot be closed", () => {
    expect(serializeJsonLd({ text: "</script>" })).not.toContain("<");
  });
});
