export type JsonLdValue =
  | string
  | number
  | boolean
  | null
  | readonly JsonLdValue[]
  | { readonly [key: string]: JsonLdValue };

export type JsonLdObject = { readonly [key: string]: JsonLdValue };

export type AnsweredQuestion = {
  readonly question: string;
  readonly answer: string;
};

export type ConfirmedPerson = {
  readonly name: string;
  readonly role?: string;
  readonly bio?: string;
};

export type OrganizationInput = {
  readonly name: string;
  readonly url: string;
  readonly description: string;
  readonly founders?: readonly ConfirmedPerson[];
};

export const faqPageJsonLd = (
  entries: readonly AnsweredQuestion[],
): JsonLdObject => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: entries.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
});

export const personJsonLd = ({
  name,
  role,
  bio,
}: ConfirmedPerson): JsonLdObject => ({
  "@type": "Person",
  name,
  ...(role === undefined ? {} : { jobTitle: role }),
  ...(bio === undefined ? {} : { description: bio }),
});

export const organizationJsonLd = ({
  name,
  url,
  description,
  founders,
}: OrganizationInput): JsonLdObject => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  name,
  url,
  description,
  ...(founders === undefined || founders.length === 0
    ? {}
    : { founder: founders.map(personJsonLd) }),
});

export const serializeJsonLd = (data: JsonLdObject): string =>
  JSON.stringify(data).replace(/</g, "\\u003c");
