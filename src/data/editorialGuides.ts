export type EditorialGuide = { slug: string; title: string; description: string; tools: string[]; sections: [string, string][] };
export const editorialGuides: EditorialGuide[] = [
  {
    "slug": "choose-image-format",
    "title": "JPG, PNG or WebP: choose the right image format",
    "description": "Compare formats for photos, transparent graphics and web publishing.",
    "tools": [
      "jpg-to-png",
      "png-to-jpg",
      "jpg-to-webp",
      "webp-to-jpg",
      "image-compressor"
    ],
    "sections": [
      [
        "Choose for the destination",
        "JPEG is widely compatible and often compact for photographs. PNG preserves transparency and sharp edges without lossy compression, which makes it useful for diagrams and screenshots. WebP supports lossy and lossless encoding and transparency, but check whether your destination accepts it."
      ],
      [
        "Run a comparison",
        "Take a 1600 × 1200 photo you own. Keep the original and create JPEG and WebP copies. Record the sizes and zoom into fine text, hair or foliage to inspect artifacts. If a 600 KB source becomes 240 KB, the reduction is (600 − 240) ÷ 600 × 100 = 60%. These numbers are illustrative, not a promised compression ratio."
      ],
      [
        "Check transparency separately",
        "Convert a transparent logo to JPEG only if an opaque background is acceptable. Inspect the result against light and dark backgrounds. Converting JPEG back to PNG cannot restore missing transparency or lost detail. Avoid repeatedly re-encoding a lossy image."
      ],
      [
        "Verify before publishing",
        "Open the export in a second viewer, check dimensions and actual file size, and retain an original for archival purposes. For web pages, choose dimensions appropriate for the displayed size and check the page on mobile."
      ]
    ]
  },
  {
    "slug": "resize-compress-images",
    "title": "Resize and compress images for a file size limit",
    "description": "Reduce dimensions and file weight without unnecessarily sacrificing legibility.",
    "tools": [
      "image-resizer",
      "image-compressor",
      "image-cropper",
      "exam-photo-signature-resizer",
      "exif-metadata-remover"
    ],
    "sections": [
      [
        "Separate dimensions from file size",
        "A 4000 × 3000 photo has 12 million pixels. Resizing to 2000 × 1500 retains the 4:3 ratio but only 3 million pixels. That does not imply the encoded bytes will shrink by exactly 75%; format, quality and image detail also matter."
      ],
      [
        "Read the upload rules",
        "Check the required width, height, format and maximum file size. Crop only when the subject must fit a different aspect ratio. Resize first, then compress if the result exceeds the ceiling. Work from an original rather than repeatedly recompressing an export."
      ],
      [
        "Example: a 500 KB limit",
        "Suppose a form accepts JPEG up to 500 KB with a minimum long edge of 800 pixels. Try a copy at 1200 pixels, then reduce compression quality gradually if needed. Stop when the file meets both requirements. Do not aim for an arbitrarily small file."
      ],
      [
        "Check the output",
        "Inspect text, signatures and faces at 100% zoom. Check dimensions and size in file properties. Removing EXIF metadata does not conceal visible names or locations. Always follow the actual application instructions rather than relying on a generic preset."
      ]
    ]
  },
  {
    "slug": "organize-pdf-documents",
    "title": "Merge, split and organize PDFs without losing page order",
    "description": "Build a document packet and verify page order and output quality.",
    "tools": [
      "merge-pdf",
      "split-pdf",
      "organize-pdf-pages",
      "add-page-numbers-pdf",
      "compress-pdf"
    ],
    "sections": [
      [
        "Prepare the packet",
        "Keep source files separately and use descriptive names. Establish the required order before merging. A six-page report plus a two-page appendix should produce eight pages; inspect the boundary between pages six and seven."
      ],
      [
        "Select exact pages",
        "If a ten-page document needs pages 2, 5 and 6, select those positions using the syntax shown in the tool. Printed labels such as roman numerals may differ from actual page positions. Check the resulting page count and thumbnails."
      ],
      [
        "Understand compression",
        "A lossless rewrite may remove redundant PDF objects but leave large embedded scans unchanged. Check whether text is selectable and whether forms and annotations remain intact. Editing a digitally signed file can invalidate its signature."
      ],
      [
        "Verify independently",
        "Open the result in a separate PDF reader and inspect every page before submitting. A visual signature is not proof of a cryptographic digital signature. Keep the source documents and avoid unnecessary uploads of private information."
      ]
    ]
  },
  {
    "slug": "convert-scans-to-text",
    "title": "Extract readable text from scanned images and PDFs",
    "description": "Prepare a scan for OCR and verify the extracted text against the original.",
    "tools": [
      "image-to-text-ocr",
      "scanned-pdf-to-text",
      "image-cropper",
      "pdf-to-jpg"
    ],
    "sections": [
      [
        "Check whether OCR is necessary",
        "If you can select a sentence in a PDF, it may already contain a text layer. A photographed receipt or scan without selectable text usually requires optical character recognition. OCR converts visible shapes into text; it does not establish that the text is correct."
      ],
      [
        "Prepare the source",
        "Rotate the image upright, crop irrelevant borders and use a sharp, evenly lit image. Preserve enough resolution to distinguish O from 0. Around 300 dots per inch is a useful starting point for printed text, but actual requirements depend on the source and type size."
      ],
      [
        "Verify a small example",
        "Use a sample receipt containing a date, item quantity and total. Compare the extracted values with the image line by line. A single incorrect decimal point can change an amount. Tables and multi-column layouts may appear in an unexpected reading order."
      ],
      [
        "Handle the result",
        "Correct errors before copying the text into its destination. Retain the original scan. Browser OCR can use considerable memory and may fetch language assets; long documents may need smaller batches. Never treat unverified OCR as a certified transcription."
      ]
    ]
  },
  {
    "slug": "clean-text-and-count-words",
    "title": "Clean pasted text and check word counts reliably",
    "description": "Remove duplicate lines and understand differences between text counters.",
    "tools": [
      "word-character-counter",
      "remove-duplicate-lines",
      "case-converter",
      "text-diff-checker",
      "markdown-to-clean-text"
    ],
    "sections": [
      [
        "Keep a baseline",
        "Work on a non-sensitive copy. A word counter may treat whitespace-separated tokens differently from a publishing platform, especially with hyphens, emoji and languages without spaces. Use the destination platform's count for strict limits."
      ],
      [
        "Try a small test",
        "Consider three lines: apple, banana, apple. Removing exact duplicates leaves two distinct values. Decide whether blank lines, surrounding whitespace and capitalization should count as meaningful differences. Check the tool's behavior before cleaning a larger list."
      ],
      [
        "Convert case selectively",
        "Uppercase and lowercase transformations can change identifiers and abbreviations. Title case is not a full editorial style guide. Preserve code, URLs and case-sensitive IDs; normalize whitespace only if layout is not important."
      ],
      [
        "Compare before saving",
        "Use a text comparison tool to inspect what was removed or changed, particularly the first and last lines. Unicode character-count rules can differ between applications, so check the final limit in the service where the text will be submitted."
      ]
    ]
  },
  {
    "slug": "validate-json-and-encoded-data",
    "title": "Validate JSON and understand Base64 before sharing data",
    "description": "Debug JSON syntax and distinguish encoding from authentication.",
    "tools": [
      "json-formatter-validator",
      "base64-encoder-decoder",
      "url-encoder-decoder",
      "jwt-decoder",
      "regex-tester"
    ],
    "sections": [
      [
        "Start with a minimal object",
        "A valid example is {\"name\":\"Ada\",\"active\":true}. JSON property names and strings require double quotes. Remove trailing commas and comments before using a strict parser. Formatting an object does not establish that its business fields are correct."
      ],
      [
        "Check data shape",
        "A parsed object may still violate an API contract. An API expecting numeric quantity may reject \"3\" even though it is valid JSON. Compare types and required keys with the API documentation. Use synthetic records rather than customer data."
      ],
      [
        "Encoding is not secrecy",
        "Base64 represents bytes as text: the ASCII string Hello becomes SGVsbG8=. Anyone can reverse the encoding. URL percent-encoding handles reserved characters in a URL component; it is not encryption. Escape the relevant component rather than blindly encoding an entire URL."
      ],
      [
        "Treat tokens as credentials",
        "Decoding a JWT reveals its header and payload, not whether its signature is valid. Never paste a live production token into an unfamiliar tool. Authentication requires signature and claim verification by the receiving application. Use fictional data to practice."
      ]
    ]
  },
  {
    "slug": "check-website-indexing",
    "title": "Check robots.txt, sitemaps and canonical URLs before publishing",
    "description": "Understand crawling, indexing and URL consistency with a small website example.",
    "tools": [
      "robots-txt-generator",
      "xml-sitemap-generator",
      "meta-tag-generator",
      "url-slug-generator"
    ],
    "sections": [
      [
        "Choose one preferred origin",
        "Pick one HTTPS origin, such as https://example.com, and use it consistently in internal links, canonical tags and sitemaps. Redirect alternate hostnames to the preferred one where appropriate. A canonical tag is a signal, not a substitute for a functioning page."
      ],
      [
        "Read crawler rules",
        "A robots.txt file containing User-agent: * and Disallow: / blocks compliant crawlers. A public site intended to be searchable generally needs content paths accessible. Robots.txt is not authentication and must not be used to protect confidential information."
      ],
      [
        "Create a small sitemap",
        "List absolute URLs for the home page, a tool and a guide. Include accessible, indexable, preferred URLs, not redirects, errors or duplicates. Supply modification dates only when they represent actual meaningful changes."
      ],
      [
        "Inspect the live website",
        "Use Search Console URL Inspection to check the response, robots rules and noindex directives. Submit the sitemap and investigate excluded pages based on the reported reasons. Discovery, crawling and indexing differ, and none guarantees a search ranking."
      ]
    ]
  },
  {
    "slug": "estimate-loan-cost",
    "title": "Estimate loan payments and compare total cost",
    "description": "Understand fixed-rate loan assumptions and compare repayment scenarios.",
    "tools": [
      "emi-loan-calculator",
      "emi-prepayment-calculator",
      "percentage-calculator",
      "compound-interest-fd-calculator"
    ],
    "sections": [
      [
        "Identify inputs",
        "A standard fixed-rate amortizing loan uses principal P, monthly interest rate r and number of monthly payments n. A nominal annual rate of 12% corresponds to r = 0.01 when divided by 12 and 100. For zero interest, divide principal by payment count."
      ],
      [
        "Calculate an example",
        "For a principal of 100,000 over 12 months at 12% nominal annual interest, P × r × (1+r)^n ÷ ((1+r)^n−1) gives a monthly payment of approximately 8,885. Total payments are about 106,619 and interest about 6,619 before fees and rounding. Use any consistent currency."
      ],
      [
        "Compare total cost",
        "A longer tenure can lower the monthly installment but increase total interest. Compare schedules with the same principal and rate; examine fees, variable rates and penalties separately. A prepayment estimate depends on whether the lender reduces tenure or monthly installment."
      ],
      [
        "Check lender terms",
        "Actual schedules may use daily interest, different rounding, taxes or insurance. A calculator is an estimate, not a loan offer or eligibility assessment. Confirm the payment schedule and conditions with your lender before making a decision."
      ]
    ]
  },
  {
    "slug": "plan-youtube-metadata",
    "title": "Plan YouTube titles, tags and chapters for your own content",
    "description": "Build original metadata and useful chapter lists without promising ranking results.",
    "tools": [
      "youtube-title-description-extractor",
      "youtube-tag-extractor",
      "youtube-timestamp-chapter-generator",
      "youtube-title-ctr-previewer"
    ],
    "sections": [
      [
        "Use metadata for context",
        "Public titles, descriptions and uploader tags can help explain how a video is presented. An empty tag list may mean none were supplied. Public visibility does not transfer copyright; do not copy another creator's descriptions or reuse material without permission."
      ],
      [
        "Write for a specific audience",
        "For a five-minute photo tutorial, Resize photos for a 500 KB upload is more descriptive than a generic viral promise. A description should explain the task, example and relevant restrictions. Use your own wording and avoid unrelated keywords."
      ],
      [
        "Build chapters from real timing",
        "An illustrative chapter list is 0:00 Introduction, 0:40 Choose dimensions, 2:00 Compress and 3:30 Verify the output. Replace these fictional timestamps with actual video positions. Check ascending order and the opening timestamp."
      ],
      [
        "Verify before publishing",
        "Preview the title on a narrow screen and check whether essential words remain visible. Preview tools cannot predict click-through rate. Metadata lookups may fail for private videos or exhausted quota; use the platform's editor for final publication."
      ]
    ]
  },
  {
    "slug": "create-and-check-qr-codes",
    "title": "Create a QR code and test it before printing",
    "description": "Prepare a readable QR code and verify the destination independently.",
    "tools": [
      "qr-code-generator",
      "qr-barcode-scanner",
      "url-encoder-decoder",
      "image-resizer"
    ],
    "sections": [
      [
        "Choose a stable destination",
        "Use an HTTPS address you control or trust. Verify the URL, including its hostname and path, before encoding it. Never embed passwords, private tokens or personal details in a public QR code. Anyone who scans it can read the data."
      ],
      [
        "Make a proof",
        "Generate a QR code for a sample landing page and save the original image. Keep the blank border around it and use strong foreground and background contrast. Avoid stretching it; more encoded data generally makes the pattern denser."
      ],
      [
        "Test the actual output",
        "Scan the exported image using a different device, then test a printed proof at the intended size and distance. Check decoded text before opening the destination. Test under ordinary lighting rather than just zooming on a monitor."
      ],
      [
        "Maintain the destination",
        "A static QR code does not automatically update if the encoded URL changes. Before printing a large batch, confirm the destination works and scan the final design. Provide a readable short URL as an alternative."
      ]
    ]
  }
];
export const guidesForTool = (slug: string) => editorialGuides.filter(guide => guide.tools.includes(slug));
