export function gql(strings, ...args) {
  let str = "";
  strings.forEach((string, i) => {
    str += string + (args[i] || "");
  });
  return str;
}
export const SitePartsFragmentDoc = gql`
    fragment SiteParts on Site {
  __typename
  site_name
  site_url
  email
  zone
  devisButtonLabel
  devis_mailto_subject
  devis_mailto_body
  youtube_url
  pinterest_url
  instagram_url
  logo
  logoAlt
  logoFooter
  navAccueil
  navAteliers
  navEvjf
  navEntreprises
  navCollectivites
  navBlog
  navContact
  navBlogFooter
  footer_description
  footer_copyright
  footer_note
  clients_title
  clients_image
  clients_image_alt
  blogIndexEyebrow
  blogIndexTitle
  blogIndexLead
  blogIndexSeoTitle
  blogIndexSeoDescription
}
    `;
export const PagePartsFragmentDoc = gql`
    fragment PageParts on Page {
  __typename
  seo {
    __typename
    title
    description
    ogImage
    ogImageAlt
  }
  blocks {
    __typename
    ... on PageBlocksHeroHome {
      eyebrow
      titleBefore
      titleEm
      titleAfter
      pillars
      text
      image
      imageAlt
      imageCrop
      primaryCtaLabel
      primaryCtaHref
      secondaryCtaLabel
      secondaryCtaHref
    }
    ... on PageBlocksPageHeader {
      breadcrumb
      eyebrow
      title
      lead
    }
    ... on PageBlocksClients {
      note
    }
    ... on PageBlocksCardGrid {
      eyebrow
      title
      lead
      layout
      centered
      altBackground
      cards {
        __typename
        tag
        title
        description
        image
        imageAlt
        imageCrop
        items
        chips
        links {
          __typename
          label
          href
        }
      }
      footerCtaLabel
      footerCtaHref
    }
    ... on PageBlocksProcess {
      ariaLabel
      steps {
        __typename
        num
        title
        text
      }
    }
    ... on PageBlocksPortfolio {
      eyebrow
      title
      lead
      items {
        __typename
        category
        categoryLabel
        title
        lightboxTitle
        lightboxSubtitle
        image
        imageAlt
        imageCrop
      }
    }
    ... on PageBlocksAbout {
      eyebrow
      title
      image
      imageAlt
      imageCrop
      paragraphs
      stats {
        __typename
        value
        label
      }
      ctaLabel
      ctaHref
      ctaMailto
      altBackground
    }
    ... on PageBlocksBlogPreview {
      eyebrow
      title
      lead
      ctaLabel
      posts {
        __typename
        slug
        excerpt
        image
        imageAlt
        imageCrop
      }
    }
    ... on PageBlocksCta {
      eyebrow
      title
      lead
      primaryCtaLabel
      primaryCtaMailto
      primaryCtaHref
      secondaryCtaLabel
      secondaryCtaHref
      secondaryCtaExternal
      checklistTitle
      checklistItems
      showSocials
      emailNote
      zoneNote
    }
    ... on PageBlocksRichText {
      eyebrow
      title
      body
      image
      imageAlt
      imageCrop
      altBackground
    }
  }
}
    `;
export const BlogPartsFragmentDoc = gql`
    fragment BlogParts on Blog {
  __typename
  title
  date
  category
  excerpt
  image
  image_alt
  body
}
    `;
export const SiteDocument = gql`
    query site($relativePath: String!) {
  site(relativePath: $relativePath) {
    ... on Document {
      _sys {
        filename
        basename
        hasReferences
        breadcrumbs
        path
        relativePath
        extension
      }
      id
    }
    ...SiteParts
  }
}
    ${SitePartsFragmentDoc}`;
export const SiteConnectionDocument = gql`
    query siteConnection($before: String, $after: String, $first: Float, $last: Float, $sort: String, $filter: SiteFilter) {
  siteConnection(
    before: $before
    after: $after
    first: $first
    last: $last
    sort: $sort
    filter: $filter
  ) {
    pageInfo {
      hasPreviousPage
      hasNextPage
      startCursor
      endCursor
    }
    totalCount
    edges {
      cursor
      node {
        ... on Document {
          _sys {
            filename
            basename
            hasReferences
            breadcrumbs
            path
            relativePath
            extension
          }
          id
        }
        ...SiteParts
      }
    }
  }
}
    ${SitePartsFragmentDoc}`;
export const PageDocument = gql`
    query page($relativePath: String!) {
  page(relativePath: $relativePath) {
    ... on Document {
      _sys {
        filename
        basename
        hasReferences
        breadcrumbs
        path
        relativePath
        extension
      }
      id
    }
    ...PageParts
  }
}
    ${PagePartsFragmentDoc}`;
export const PageConnectionDocument = gql`
    query pageConnection($before: String, $after: String, $first: Float, $last: Float, $sort: String, $filter: PageFilter) {
  pageConnection(
    before: $before
    after: $after
    first: $first
    last: $last
    sort: $sort
    filter: $filter
  ) {
    pageInfo {
      hasPreviousPage
      hasNextPage
      startCursor
      endCursor
    }
    totalCount
    edges {
      cursor
      node {
        ... on Document {
          _sys {
            filename
            basename
            hasReferences
            breadcrumbs
            path
            relativePath
            extension
          }
          id
        }
        ...PageParts
      }
    }
  }
}
    ${PagePartsFragmentDoc}`;
export const BlogDocument = gql`
    query blog($relativePath: String!) {
  blog(relativePath: $relativePath) {
    ... on Document {
      _sys {
        filename
        basename
        hasReferences
        breadcrumbs
        path
        relativePath
        extension
      }
      id
    }
    ...BlogParts
  }
}
    ${BlogPartsFragmentDoc}`;
export const BlogConnectionDocument = gql`
    query blogConnection($before: String, $after: String, $first: Float, $last: Float, $sort: String, $filter: BlogFilter) {
  blogConnection(
    before: $before
    after: $after
    first: $first
    last: $last
    sort: $sort
    filter: $filter
  ) {
    pageInfo {
      hasPreviousPage
      hasNextPage
      startCursor
      endCursor
    }
    totalCount
    edges {
      cursor
      node {
        ... on Document {
          _sys {
            filename
            basename
            hasReferences
            breadcrumbs
            path
            relativePath
            extension
          }
          id
        }
        ...BlogParts
      }
    }
  }
}
    ${BlogPartsFragmentDoc}`;
export function getSdk(requester) {
  return {
    site(variables, options) {
      return requester(SiteDocument, variables, options);
    },
    siteConnection(variables, options) {
      return requester(SiteConnectionDocument, variables, options);
    },
    page(variables, options) {
      return requester(PageDocument, variables, options);
    },
    pageConnection(variables, options) {
      return requester(PageConnectionDocument, variables, options);
    },
    blog(variables, options) {
      return requester(BlogDocument, variables, options);
    },
    blogConnection(variables, options) {
      return requester(BlogConnectionDocument, variables, options);
    }
  };
}
import { createClient } from "tinacms/dist/client";
const generateRequester = (client) => {
  const requester = async (doc, vars, options) => {
    let url = client.apiUrl;
    if (options?.branch) {
      const index = client.apiUrl.lastIndexOf("/");
      url = client.apiUrl.substring(0, index + 1) + options.branch;
    }
    const data = await client.request({
      query: doc,
      variables: vars,
      url
    }, options);
    return { data: data?.data, errors: data?.errors, query: doc, variables: vars || {} };
  };
  return requester;
};
export const ExperimentalGetTinaClient = () => getSdk(
  generateRequester(
    createClient({
      url: "http://localhost:4001/graphql",
      queries
    })
  )
);
export const queries = (client) => {
  const requester = generateRequester(client);
  return getSdk(requester);
};
