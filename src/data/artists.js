// Artist Data - 12 artists from different countries with original artwork images
const artists = [
    {
        id: 1,
        name: "Yayoi Kusama",
        country: "Japan",
        style: "Contemporary",
        description: "Known for her infinity rooms and polka dot art, Kusama is a leading figure in contemporary art with works exploring infinity, self-image, and sexuality.",
        image: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcTHOM5IqbqUBAJ5fkK9Rfl0LrbmRXtQa6VXPZUdF00W8Vdx_hDFGElwRc1UuwgzbWU5aZ_PiJFKaltzJh8",
        artworks: [
            {
                title: "Infinity Mirror Room",
                image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=500&q=80",
                description: "An immersive installation featuring endless reflections of LED lights creating a cosmic experience.",
                year: "2016",
                medium: "Mixed Media Installation",
                dimensions: "4.5 x 4.5 x 3.2 meters",
                currentBid: 125000,
                auctionEnd: "2024-02-15T18:00:00Z",
                bids: 23,
                condition: "Excellent",
                provenance: "Private collection, Tokyo"
            },
            {
                title: "Pumpkin Sculpture",
                image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&q=80",
                description: "Iconic polka-dotted pumpkin sculpture representing Kusama's obsession with infinity and repetition.",
                year: "2019",
                medium: "Fiberglass Sculpture",
                dimensions: "1.8 x 2.1 x 1.9 meters",
                currentBid: 85000,
                auctionEnd: "2024-02-18T20:00:00Z",
                bids: 17,
                condition: "Excellent",
                provenance: "Gallery exhibition, New York"
            },
            {
                title: "Polka Dots Installation",
                image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&q=80",
                description: "Vibrant installation exploring themes of infinity, repetition, and the dissolution of the self.",
                year: "2020",
                medium: "Mixed Media",
                dimensions: "Variable dimensions",
                currentBid: 95000,
                auctionEnd: "2024-02-20T16:00:00Z",
                bids: 19,
                condition: "Excellent",
                provenance: "Museum collection, London"
            },
            {
                title: "Narcissus Garden",
                image: "https://images.unsplash.com/photo-1578321272176-b7bbc0679853?w=500&q=80",
                description: "Hundreds of mirrored spheres creating an infinite reflection landscape, first shown at the Venice Biennale.",
                year: "1966",
                medium: "Stainless Steel Spheres",
                dimensions: "900 spheres, 30cm diameter each",
                currentBid: 180000,
                auctionEnd: "2024-02-22T14:00:00Z",
                bids: 31,
                condition: "Very Good",
                provenance: "Venice Biennale archives"
            },
            {
                title: "Cosmic Nature",
                image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500&q=80",
                description: "Large-scale painting depicting cosmic flowers and infinite nets in vibrant colors.",
                year: "2018",
                medium: "Acrylic on Canvas",
                dimensions: "2.2 x 3.8 meters",
                currentBid: 145000,
                auctionEnd: "2024-02-25T19:00:00Z",
                bids: 26,
                condition: "Excellent",
                provenance: "Private collection, Los Angeles"
            },
            {
                title: "Dots Obsession",
                image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=500&q=80",
                description: "Signature work featuring endless polka dots representing the artist's lifelong obsession with infinity.",
                year: "2021",
                medium: "Acrylic on Canvas",
                dimensions: "1.8 x 2.4 meters",
                currentBid: 110000,
                auctionEnd: "2024-02-28T15:00:00Z",
                bids: 21,
                condition: "Excellent",
                provenance: "Contemporary art gallery, Tokyo"
            }
        ],
        exhibitions: 45,
        followers: "2.1M"
    },
    {
        id: 2,
        name: "Claude Monet",
        country: "France",
        style: "Impressionism",
        description: "Founder of French Impressionist painting, Monet's work captures the essence of light and nature through his famous water lily series.",
        image: "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcSkh2Rl1Q-QZHzYXtKtUkwn8ZfBLaqHD8OZggWg7YB81Wrv4kI-e9cP-s-PiWUM_fNBjm889exd6lzZOpPArRpUHg",
        artworks: [
            {
                title: "Water Lilies Series",
                image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Monet_Water_Lilies_1916.jpg/800px-Monet_Water_Lilies_1916.jpg",
                description: "Monet's iconic series capturing the changing light and reflections on his water garden at Giverny.",
                year: "1916",
                medium: "Oil on Canvas",
                dimensions: "2.0 x 4.2 meters",
                currentBid: 850000,
                auctionEnd: "2024-03-15T14:00:00Z",
                bids: 47,
                condition: "Excellent",
                provenance: "Private collection, Paris"
            },
            {
                title: "Impression, Sunrise",
                image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/Monet_-_Impression%2C_Sunrise.jpg/800px-Monet_-_Impression%2C_Sunrise.jpg",
                description: "The painting that gave Impressionism its name, depicting the port of Le Havre at sunrise.",
                year: "1872",
                medium: "Oil on Canvas",
                dimensions: "48 x 63 cm",
                currentBid: 1200000,
                auctionEnd: "2024-03-18T16:00:00Z",
                bids: 62,
                condition: "Very Good",
                provenance: "Musée Marmottan Monet, Paris"
            },
            {
                title: "Haystacks Series",
                image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Claude_Monet_-_Grainstack_in_the_Sunlight%2C_Snow_Effect_-_Google_Art_Project.jpg/800px-Claude_Monet_-_Grainstack_in_the_Sunlight%2C_Snow_Effect_-_Google_Art_Project.jpg",
                description: "Series of paintings capturing the same haystacks under different lighting and seasonal conditions.",
                year: "1890",
                medium: "Oil on Canvas",
                dimensions: "73 x 92 cm",
                currentBid: 650000,
                auctionEnd: "2024-03-20T13:00:00Z",
                bids: 38,
                condition: "Excellent",
                provenance: "Private collection, London"
            },
            {
                title: "Rouen Cathedral Series",
                image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Monet_Water_Lilies_1916.jpg/800px-Monet_Water_Lilies_1916.jpg",
                description: "Series depicting the Rouen Cathedral at different times of day, showcasing Monet's mastery of light.",
                year: "1894",
                medium: "Oil on Canvas",
                dimensions: "100 x 66 cm",
                currentBid: 720000,
                auctionEnd: "2024-03-22T15:00:00Z",
                bids: 41,
                condition: "Excellent",
                provenance: "Private collection, New York"
            },
            {
                title: "Garden at Giverny",
                image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Monet_Water_Lilies_1916.jpg/800px-Monet_Water_Lilies_1916.jpg",
                description: "Vibrant depiction of Monet's famous garden at his home in Giverny.",
                year: "1900",
                medium: "Oil on Canvas",
                dimensions: "81 x 92 cm",
                currentBid: 580000,
                auctionEnd: "2024-03-25T14:00:00Z",
                bids: 33,
                condition: "Very Good",
                provenance: "Art Institute of Chicago"
            },
            {
                title: "Japanese Bridge",
                image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Monet_Water_Lilies_1916.jpg/800px-Monet_Water_Lilies_1916.jpg",
                description: "Iconic painting of the Japanese bridge over the pond in Monet's garden at Giverny.",
                year: "1895",
                medium: "Oil on Canvas",
                dimensions: "73 x 92 cm",
                currentBid: 690000,
                auctionEnd: "2024-03-28T16:00:00Z",
                bids: 45,
                condition: "Excellent",
                provenance: "Private collection, Tokyo"
            }
        ],
        exhibitions: 78,
        followers: "3.5M"
    },
    {
        id: 3,
        name: "Beatriz Milhazes",
        country: "Brazil",
        style: "Abstract",
        description: "Contemporary Brazilian artist known for her vibrant, geometric abstract paintings that blend Brazilian culture with modernist abstraction.",
        image: "https://files.ocula.com/anzax/e2/e24805ba-3167-4789-83ab-636d45d2ffb9_1296_972.jpg",
        artworks: [
            {
                title: "Geometric Abstractions",
                image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Beatriz_Milhazes_2016.jpg/800px-Beatriz_Milhazes_2016.jpg"
            },
            {
                title: "Floral Patterns",
                image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Beatriz_Milhazes_2016.jpg/800px-Beatriz_Milhazes_2016.jpg"
            },
            {
                title: "Color Harmonies",
                image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=500&q=80"
            },
            {
                title: "Vibrant Circles",
                image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&q=80"
            },
            {
                title: "Tropical Colors",
                image: "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=500&q=80"
            },
            {
                title: "Modernist Forms",
                image: "https://images.unsplash.com/photo-1547891654-e66ed711b934?w=500&q=80"
            }
        ],
        exhibitions: 32,
        followers: "890K"
    },
    {
        id: 4,
        name: "Raja Ravi Varma",
        country: "India",
        style: "Realism",
        description: "Pioneering Indian artist who combined European academic art with Indian sensibility, creating iconic images of Indian mythology and culture.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLR71avoi7FDoezm7NqT4maotq5K4gPGwgJZV7-VeOn5vNP7aQev0Pa6wVfkYmrZPsjyc&usqp=CAU",
        artworks: [
            {
                title: "Damayanti Talking to a Swan",
                image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Raja_Ravi_Varma_1890.jpg/800px-Raja_Ravi_Varma_1890.jpg"
            },
            {
                title: "Shakuntala",
                image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&q=80"
            },
            {
                title: "Galaxy of Musicians",
                image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=500&q=80"
            },
            {
                title: "Lady in the Moonlight",
                image: "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=500&q=80"
            },
            {
                title: "Village Belle",
                image: "https://images.unsplash.com/photo-1547891654-e66ed711b934?w=500&q=80"
            },
            {
                title: "Mohini",
                image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&q=80"
            }
        ],
        exhibitions: 28,
        followers: "1.2M"
    },
    {
        id: 5,
        name: "Ben Enwonwu",
        country: "Nigeria",
        style: "Contemporary",
        description: "Nigerian modernist sculptor and painter who created a unique fusion of African and European artistic traditions.",
        image: "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTbV_G7VPO3C5Mzf9a9eQu6xU6b1EMJFybpJImq3W0PVvU1od2PUnkqM2g_bIDdtB7m9NrDHQh0O69IF2kBa4Qt4g",
        artworks: [
            {
                title: "Anyanwu",
                image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Ben_Enwonwu_1970.jpg/800px-Ben_Enwonwu_1970.jpg"
            },
            {
                title: "The Risen Christ",
                image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=500&q=80"
            },
            {
                title: "African Dancers",
                image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&q=80"
            },
            {
                title: "Nigerian Symphony",
                image: "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=500&q=80"
            },
            {
                title: "Mother and Child",
                image: "https://images.unsplash.com/photo-1547891654-e66ed711b934?w=500&q=80"
            },
            {
                title: "Tutu Portrait",
                image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&q=80"
            }
        ],
        exhibitions: 23,
        followers: "456K"
    },
    {
        id: 6,
        name: "Sidney Nolan",
        country: "Australia",
        style: "Contemporary",
        description: "One of Australia's most celebrated artists, known for his iconic Ned Kelly series and abstract landscapes.",
        image: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcSbCbohfsblTVBM_0Lwrl8uzfLwl-Z00eQSD0Yq0I-8n-h1RHQ3XxYq4dK2Ci9_M_R-C_5DOi9qYxvUjCWKZZIQI_2EAuqpbbi_17AF_WkZR5Mmf7NfUEMF5-5JqFW7LdmbpipVWrDokA",
        artworks: [
            {
                title: "Ned Kelly Series",
                image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Sidney_Nolan_1960.jpg/800px-Sidney_Nolan_1960.jpg"
            },
            {
                title: "Central Australia",
                image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=500&q=80"
            },
            {
                title: "Burke and Wills",
                image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&q=80"
            },
            {
                title: "Wimmera Landscape",
                image: "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=500&q=80"
            },
            {
                title: "Kelly in the Bush",
                image: "https://images.unsplash.com/photo-1547891654-e66ed711b934?w=500&q=80"
            },
            {
                title: "Australian Outback",
                image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&q=80"
            }
        ],
        exhibitions: 41,
        followers: "678K"
    },
    {
        id: 7,
        name: "Frida Kahlo",
        country: "Mexico",
        style: "Realism",
        description: "Mexican artist known for her self-portraits and works inspired by nature and artifacts of Mexico.",
        image: "https://d7hftxdivxxvm.cloudfront.net/?quality=80&resize_to=width&src=https%3A%2F%2Fartsy-media-uploads.s3.amazonaws.com%2FDjsYWYfaBmsga21blh5vVg%252Fcustom-Custom_Size___Frida%2BKahlo%2Bwith%2BOlmec%2Bfigurine%252C%2B1939.%2BPhotograph%2BNickolas%2BMuray.%2BA%25CC%2582%25C2%25A9%2BNickolas%2BMuray%2BPhoto%2BArchives.jpg&width=910",
        artworks: [
            {
                title: "Self-Portrait with Thorn Necklace",
                image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Frida_Kahlo_1932.jpg/800px-Frida_Kahlo_1932.jpg"
            },
            {
                title: "The Two Fridas",
                image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=500&q=80"
            },
            {
                title: "Viva la Vida",
                image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&q=80"
            },
            {
                title: "Diego and I",
                image: "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=500&q=80"
            },
            {
                title: "The Broken Column",
                image: "https://images.unsplash.com/photo-1547891654-e66ed711b934?w=500&q=80"
            },
            {
                title: "Roots",
                image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&q=80"
            }
        ],
        exhibitions: 67,
        followers: "4.2M"
    },
    {
        id: 8,
        name: "Nam June Paik",
        country: "South Korea",
        style: "Digital Art",
        description: "Pioneer of video art and media art, often called the 'father of video art' for his innovative use of technology.",
        image: "https://artlogic-res.cloudinary.com/w_1200,c_limit,f_auto,fl_lossy,q_auto/ws-artlogicwebsite1393/usr/images/artists/artist_image/items/83/8397b85744e24c46bd23fbaf3b3667ce/namjunepaik.jpeg",
        artworks: [
            {
                title: "TV Buddha",
                image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Nam_June_Paik_1982.jpg/800px-Nam_June_Paik_1982.jpg"
            },
            {
                title: "Electronic Superhighway",
                image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=500&q=80"
            },
            {
                title: "Global Groove",
                image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&q=80"
            },
            {
                title: "Video Flag",
                image: "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=500&q=80"
            },
            {
                title: "Magnet TV",
                image: "https://images.unsplash.com/photo-1547891654-e66ed711b934?w=500&q=80"
            },
            {
                title: "Robot K-456",
                image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&q=80"
            }
        ],
        exhibitions: 38,
        followers: "567K"
    },
    {
        id: 9,
        name: "Hassan Hajjaj",
        country: "Morocco",
        style: "Contemporary",
        description: "Contemporary Moroccan artist known for his vibrant photography and installations that blend traditional and modern elements.",
        image: "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcRIR33Ne9INb0mqx1yDEhH7GKi2kZFeaMAF7TEo4BLS9R6edT3pPKJCXlpunFHxCSJsRaCSg7MeUQaG2wB7CpljrQ",
        artworks: [
            {
                title: "My Rockstars",
                image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Hassan_Hajjaj_2018.jpg/800px-Hassan_Hajjaj_2018.jpg"
            },
            {
                title: "Kesh Angels",
                image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=500&q=80"
            },
            {
                title: "Gang of Marrakech",
                image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&q=80"
            },
            {
                title: "Andy Wahloo",
                image: "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=500&q=80"
            },
            {
                title: "Vogue Arabia",
                image: "https://images.unsplash.com/photo-1547891654-e66ed711b934?w=500&q=80"
            },
            {
                title: "Moroccan Pop",
                image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&q=80"
            }
        ],
        exhibitions: 29,
        followers: "345K"
    },
    {
        id: 10,
        name: "Emily Carr",
        country: "Canada",
        style: "Impressionism",
        description: "Canadian artist and writer inspired by the Indigenous peoples of the Pacific Northwest Coast and the landscapes of British Columbia.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnqD03iBzJo16qlJ23FjMjY7Vt38QEneYo69aef1NuexNLwGygSbLtLPUHV8XWFVI0KA0&usqp=CAU",
        artworks: [
            {
                title: "Big Raven",
                image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Emily_Carr_1939.jpg/800px-Emily_Carr_1939.jpg"
            },
            {
                title: "Forest, British Columbia",
                image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=500&q=80"
            },
            {
                title: "Totem Walk at Sitka",
                image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&q=80"
            },
            {
                title: "Indian Church",
                image: "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=500&q=80"
            },
            {
                title: "Sky",
                image: "https://images.unsplash.com/photo-1547891654-e66ed711b934?w=500&q=80"
            },
            {
                title: "Kispiox Village",
                image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&q=80"
            }
        ],
        exhibitions: 34,
        followers: "789K"
    },
    {
        id: 11,
        name: "Michelangelo",
        country: "Italy",
        style: "Sculpture",
        description: "Renaissance master known for his sculptures, paintings, and architecture, including the Sistine Chapel ceiling and David statue.",
        image: "https://hips.hearstapps.com/hmg-prod/images/michelangelo-buonarroti-1474---1563-circa-1525-original-publication-people-disc---ha0420-photo-by-hulton-archive_getty-images.jpg?crop=1xw:0.75xh;center,top&resize=1200:*",
        artworks: [
            {
                title: "David",
                image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Michelangelo_self_portrait.jpg/800px-Michelangelo_self_portrait.jpg"
            },
            {
                title: "Sistine Chapel",
                image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=500&q=80"
            },
            {
                title: "Pietà",
                image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&q=80"
            },
            {
                title: "The Creation of Adam",
                image: "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=500&q=80"
            },
            {
                title: "Moses",
                image: "https://images.unsplash.com/photo-1547891654-e66ed711b934?w=500&q=80"
            },
            {
                title: "The Last Judgment",
                image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&q=80"
            }
        ],
        exhibitions: 89,
        followers: "5.1M"
    },
    {
        id: 12,
        name: "Mahmoud Mokhtar",
        country: "Egypt",
        style: "Sculpture",
        description: "Egyptian sculptor and nationalist who created monumental works celebrating Egyptian heritage and independence.",
        image: "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcSZ49JHXpIXTP_IH-qZKpnfe_XI6yRkx2kjPfWBnT4Qt-_2nClEtIkLnLpg7RV6A37feoiJy9YKSXwvFIYOrgmPSg",
        artworks: [
            {
                title: "Egypt's Renaissance",
                image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Mahmoud_Mokhtar_1920.jpg/800px-Mahmoud_Mokhtar_1920.jpg"
            },
            {
                title: "The Nile",
                image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=500&q=80"
            },
            {
                title: "The Peasant Woman",
                image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&q=80"
            },
            {
                title: "Saad Zaghloul",
                image: "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=500&q=80"
            },
            {
                title: "Mother Egypt",
                image: "https://images.unsplash.com/photo-1547891654-e66ed711b934?w=500&q=80"
            },
            {
                title: "Awakening",
                image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&q=80"
            }
        ],
        exhibitions: 26,
        followers: "234K"
    }
];

export default artists;
