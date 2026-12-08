const path = require("path");

exports.createSchemaCustomization = ({ actions }) => {
  const { createTypes } = actions;
  const typeDefs = `
    type ContentfulAsset implements Node {
      title: String
      file: ContentfulAssetFile
      fluid(maxWidth: Int, maxHeight: Int, quality: Int): ContentfulFluid
      fixed(width: Int, height: Int, quality: Int): ContentfulFixed
      resize(width: Int, height: Int, quality: Int): ContentfulResize
    }
    type ContentfulAssetFile {
      url: String
      fileName: String
      contentType: String
    }
    type ContentfulFluid {
      base64: String
      tracedSVG: String
      aspectRatio: Float
      src: String
      srcSet: String
      srcWebp: String
      srcSetWebp: String
      sizes: String
    }
    type ContentfulFixed {
      base64: String
      tracedSVG: String
      aspectRatio: Float
      width: Int
      height: Int
      src: String
      srcSet: String
      srcWebp: String
      srcSetWebp: String
    }
    type ContentfulResize {
      width: Int
      height: Int
      src: String
    }
    type ContentfulMarkdownRemark {
      html: String
    }
    type ContentfulSiteInformation implements Node {
      siteName: String
      siteDescription: String
      siteUrl: String
      title: String
      description: String
      twitterHandle: String
      menus: [String]
      logo: ContentfulAsset
      banner: ContentfulAsset
    }
    type ContentfulAboutMe implements Node {
      name: String
      designation: String
      age: String
      facebook: String
      github: String
      gmail: String
      instagram: String
      linkdin: String
      twitter: String
      location: String
      bannerList: [String]
      bannerImage: ContentfulAsset
      photo: ContentfulAsset
      description: ContentfulAboutMeDescription
    }
    type ContentfulAboutMeDescription {
      description: String
      childMarkdownRemark: ContentfulMarkdownRemark
    }
    type ContentfulService implements Node {
      title: String
      description: ContentfulServiceDescription
    }
    type ContentfulServiceDescription {
      description: String
      childMarkdownRemark: ContentfulMarkdownRemark
    }
    type ContentfulBlogs implements Node {
      slug: String
      title: String
      subtitle: String
      createdAt: String
      featureImage: ContentfulAsset
      description: ContentfulBlogsDescription
    }
    type ContentfulBlogsDescription {
      childMarkdownRemark: ContentfulMarkdownRemark
      description: String
    }
    type ContentfulTestimonials implements Node {
      name: String
      subTitle: String
      designation: String
      avatarImage: ContentfulAsset
      description: ContentfulTestimonialsDescription
      quote: ContentfulTestimonialsQuote
    }
    type ContentfulTestimonialsDescription {
      description: String
      childMarkdownRemark: ContentfulMarkdownRemark
    }
    type ContentfulTestimonialsQuote {
      quote: String
    }
    type ContentfulWorks implements Node {
      title: String
      siteName: String
      slug: String
      url: String
      shortDescription: String
      image: ContentfulAsset
    }
    type ContentfulPhotos implements Node {
      photos: [ContentfulAsset]
    }
  `;
  createTypes(typeDefs);
};

exports.sourceNodes = ({ actions, createNodeId, createContentDigest }) => {
  const { createNode } = actions;

  const emptyFluid = {
    base64: "",
    tracedSVG: "",
    aspectRatio: 1.5,
    src: "",
    srcSet: "",
    srcWebp: "",
    srcSetWebp: "",
    sizes: ""
  };

  const emptyAsset = {
    title: "Placeholder",
    file: {
      url: "",
      fileName: "placeholder.png",
      contentType: "image/png"
    },
    fluid: emptyFluid,
    fixed: {
      base64: "",
      tracedSVG: "",
      aspectRatio: 1,
      width: 100,
      height: 100,
      src: "",
      srcSet: "",
      srcWebp: "",
      srcSetWebp: ""
    },
    resize: {
      width: 100,
      height: 100,
      src: ""
    }
  };

  const makeNode = (type, key, data) =>
    createNode({
      ...data,
      id: createNodeId(`${type}-${key}`),
      parent: null,
      children: [],
      internal: {
        type,
        contentDigest: createContentDigest(data)
      }
    });

  makeNode("ContentfulSiteInformation", "default", {
    siteName: "Portfolio",
    siteDescription: "Personal Portfolio Site",
    siteUrl: "http://localhost:8000",
    title: "Portfolio",
    description: "Personal Portfolio Site",
    twitterHandle: "",
    menus: ["Home", "About", "Portfolio", "Blogs"],
    logo: emptyAsset,
    banner: emptyAsset
  });

  makeNode("ContentfulAboutMe", "default", {
    name: "Juan Matthew Ciputra",
    designation: "PKN",
    age: "",
    facebook: "",
    github: "",
    gmail: "",
    instagram: "",
    linkdin: "",
    twitter: "",
    location: "Indonesia",
    bannerList: [""],
    bannerImage: emptyAsset,
    photo: emptyAsset,
    description: {
      description: "Deskripsi singkat profil.",
      childMarkdownRemark: {
        html: "<p>Saya adalah Mahasiswa dari Universitas Matana dengan jurusan Manajemen, saya mempelajari pendidikan kewarganegaraan dan meneliti tentang program MBG yang di adakan oleh pemerintah.</p>"
      }
    }
  });

  makeNode("ContentfulPhotos", "default", {
    photos: []
  });

  makeNode("ContentfulService", "1", {
    title: "Web Development",
    description: {
      description: "Layanan pengembangan web.",
      childMarkdownRemark: {
        html: "<p>Layanan pengembangan web.</p>"
      }
    }
  });

  makeNode("ContentfulTestimonials", "1", {
    name: "Klien",
    subTitle: "Partner",
    designation: "Partner",
    avatarImage: emptyAsset,
    description: {
      description: "Testimoni singkat.",
      childMarkdownRemark: {
        html: "<p>Testimoni singkat.</p>"
      }
    },
    quote: {
      quote: "Testimoni singkat."
    }
  });

  makeNode("ContentfulWorks", "1", {
    title: "Contoh Proyek",
    siteName: "Contoh Proyek",
    slug: "contoh-proyek",
    url: "https://example.com",
    shortDescription: "Deskripsi singkat proyek.",
    image: emptyAsset
  });
};

exports.createPages = ({ graphql, actions }) => {
  const { createPage } = actions;

  return new Promise((resolve, reject) => {
    const blogPostTemplate = path.resolve("src/templates/blog-post.js");
    graphql(`
      {
        allContentfulBlogs {
          edges {
            node {
              slug
            }
          }
        }
      }
    `).then(result => {
      if (result.errors) {
        reject(result.errors);
      }
      const edges =
        result.data &&
        result.data.allContentfulBlogs &&
        result.data.allContentfulBlogs.edges;
      if (Array.isArray(edges)) {
        edges.forEach(edge => {
          if (edge && edge.node && edge.node.slug) {
            createPage({
              path: edge.node.slug,
              component: blogPostTemplate,
              context: {
                slug: edge.node.slug
              }
            });
          }
        });
      }
      resolve();
    });
  });
};