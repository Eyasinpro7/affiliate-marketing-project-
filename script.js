// Sample data for ads and products
        const adsData = [
        
 {  
    id: 11,  
    title: "Wireless Noise-Cancelling Headphones",  
    price: "Approx. USD $199",  
    description: "Premium wireless headphones with active noise cancellation, long battery life, and superior sound quality.",  
    image: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerBlazes.jpg",  
    adLink: "#affiliateLink7",  
    videoAds: [  
        {  
            title: "Wireless Headphones – Product Demo",  
            description: "See the demo showcasing features, design, and performance.",  
            video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"  
        }  
    ]  
  },

  {  
    id: 12,  
    title: "Smart Fitness Tracker Watch",  
    price: "Approx. USD $129",  
    description: "Track your health and fitness with real-time heart rate monitoring, sleep tracking, and multi-sport modes.",  
    image: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerJoyrides.jpg",  
    adLink: "#affiliateLink8",  
    videoAds: [  
        {  
            title: "Fitness Tracker – Feature Overview",  
            description: "Monitor daily activity, workouts, and sleep patterns.",  
            video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4"  
        }  
    ]  
  },

  {  
    id: 13,  
    title: "Portable Bluetooth Speaker",  
    price: "Approx. USD $89",  
    description: "Compact and powerful speaker with waterproof design, long battery life, and crystal-clear sound.",  
    image: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerEscapes.jpg",  
    adLink: "#affiliateLink9",  
    videoAds: [  
        {  
            title: "Bluetooth Speaker – Audio Demo",  
            description: "Listen to the quality and volume of this portable Bluetooth speaker.",  
            video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"  
        }  
    ]  
  },

  {  
    id: 14,  
    title: "High-Speed External SSD",  
    price: "Approx. USD $149",  
    description: "Reliable and fast external SSD with USB-C connectivity. Ideal for gamers, photographers, and professionals.",  
    image: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerFun.jpg",  
    adLink: "#affiliateLink10",  
    videoAds: [  
        {  
            title: "External SSD – Speed Test",  
            description: "Watch ultra-fast read/write speeds for large files.",  
            video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4"  
        }  
    ]  
  },

  {  
    id: 15,  
    title: "Wireless Ergonomic Mouse",  
    price: "Approx. USD $59",  
    description: "Comfortable wireless mouse with adjustable DPI, long battery life, and ergonomic design.",  
    image: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerMeltdowns.jpg",  
    adLink: "#affiliateLink11",  
    videoAds: [  
        {  
            title: "Ergonomic Mouse – Usage Demo",  
            description: "See how it improves productivity and comfort.",  
            video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4"  
        }  
    ]  
  },
    


        

        {  
    id: 10,  
    title: "Wireless Noise-Cancelling Headphones",  
    price: "Approx. USD $199 (or local currency equivalent)",  
    description: "Premium wireless headphones with active noise cancellation, long battery life, and superior sound quality. Perfect for work, travel, or leisure.",  
    image: "data:image/jpeg;base64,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",  
    adLink: "#affiliateLink7",  
    videoAds: [  
        {  
            title: "Wireless Headphones – Product Demo",  
            description: "Watch the demo showcasing features, design, and performance of these premium headphones.",  
            video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"  
        }  
    ]  
  },


      
        
       {   
    id: 7,  
    title: "Novak Djokovic Signature On‑Court Polo (Argentine Blue)",  
    price: "Approx. USD $155 (or local ARS equivalent)",  
    description: "Official Novak Djokovic collaboration polo shirt—lightweight, breathable fabric, heat-bonded seams, perfect for fans or players wanting elite style and comfort.",  
    image: "https://images.openai.com/static-rsc-1/3VJrwlNzZeaa3cjJHd5uDVtnm4qLB0cJ_q_ZO0E5YwdXtmLRi6vsMAh-Fedz-CrRf-2ccZxzU3eRP2LHU6w--nAs0Y-IdxJ4Z2j8GWJkB1RCMFfcB13reGHTwllgMQy82rXRhw1ny80KwdNfjZ59JQ",  
    adLink: "#affiliateLink1",  
    videoAds: [  
        {  
            title: "Novak Djokovic Polo – Product Showcase",  
            description: "See Novak wearing and explaining his signature polo shirt.",  
            video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4"  
        }  
    ]  
},

{   
    id: 8,  
    title: "Novak Djokovic Athleisure Tracksuit Set",  
    price: "Approx. USD $260 (or local ARS equivalent)",  
    description: "Full tracksuit (jacket + pants) from Djokovic x Lacoste collaboration—stylish and comfortable for both on-court and daily wear in Argentina.",  
    image: "https://wwd.com/wp-content/uploads/2023/08/LACOSTE-TRACKSUIT-FRANCHISE-PARIS-MAN-1-e1693501493746.jpeg",  
    adLink: "#affiliateLink2",  
    videoAds: [  
        {  
            title: "Novak Djokovic Tracksuit Preview",  
            description: "Watch the Djokovic tracksuit in action—style, comfort, and premium features highlighted.",  
            video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"  
        }  
    ]  
},


{   
    id: 9,  
    title: "Novak Djokovic Fan Cap & Visor Collection",  
    price: "Approx. USD $70 (or local ARS equivalent)",  
    description: "Stylish cap/visor from the Novak Djokovic collection—perfect entry-level fan merchandise for tennis lovers in Argentina. Lightweight, branded and affordable.",  
    image: "https://images.prodirectsport.com/ProductImages/Main/1009107_Main_1796262.jpg",  
    adLink: "#affiliateLink3",  
    videoAds: [  
        {  
            title: "Novak Djokovic Fan Cap – Unboxing & Try-On",  
            description: "Quick unboxing of the Djokovic branded cap—see fit, style and branding detail.",  
            video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"  
        }  
    ]  
},
        
        
        
        
        
        
        
        
 
        
        {
                id: 1,
                title: "Stop Losing Money on UPS Shipping! The Software That Finds the Cheapest & Fastest Rates (Free Trial Offer)",
                description: "Ads Focus	Cost Reduction, Efficiency, E-commerce Integration (Shopify/WooCommerce), Free Trial/Subscription Model.",
                image: "data:image/jpeg;base64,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",
                link: "Cheapest UPS Shipping Rates, E-commerce Logistics Software, UPS Shipping Calculator Tool, Freight Management System Free Trial",
                videoAds: [
                    {
                        title: "Stop Losing Money on UPS Shipping! ",
                        description: "Are you overpaying for every UPS label? This Logistics Optimization Software automatically compares UPS Ground, Air, and Freight rates, ensuring you always get the best deal. It integrates seamlessly with Shopify/WooCommerce and tracks every package instantly. Get an exclusive 30-Day FREE Trial and see your shipping costs drop by 15% guaranteed! Click here to optimize your e-commerce shipping now!",
                        video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4"
                    },
                    {
                        title: "Logistics Tracking & Optimization Software (Target: Small E-commerce)",
                        description: "Stylish and comfortable beach outfits",
                        video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
                    }
                ]
            },
            {
                id: 2,
                title: "Collector's Piece: Own a Piece of Air Cargo History with This Official UPS 747 Model (Limited Stock!)",
                description: "Scarcity/Limited Edition, Officially Licensed Memorabilia, Gifting, Specific Aircraft Model (e.g., 747-8F, MD-11F).",
                image: "data:image/jpeg;base64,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",
                link: "UPS Model Plane for Sale, Diecast Cargo Aircraft Collectibles, Boeing 747-8F Model, Limited Edition UPS Gear",
                videoAds: [
                    {
                        title: "Aviation Memorabilia / Model UPS Cargo Planes (Target: Enthusiasts/Collectors)",
                        description: "UPS Model Plane for Sale, Diecast Cargo Aircraft Collectibles, Boeing 747-8F Model, Limited Edition UPS Gear",
                        video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"
                    }
                ]
            },
            {
                id: 3,
                title: "Tired of Damaged Packages? Upgrade to the Heavy-Duty Shipping Boxes & Tape UPS Professionals Trust (Bulk Discount!)",
                description: "Durability/Damage Reduction, Bulk/Volume Discount, Heavy-Duty Materials, High-Volume Purchase Potential.",
                image: "data:image/jpeg;base64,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",
                link: "#",
                videoAds: [
                    {
                        title: "igh-Quality Durable Shipping Supplies (Target: Busy Senders/Small Business)",
                        description: "Heavy Duty Shipping Boxes Bulk, Best Packaging Tape for UPS, Discount Shipping Supplies E-commerce, Industrial Grade Shipping Labels",
                        video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4"
                    }
                ]
            },
            {
                id: 4,
                title: "Official Biography/Memoir (Non-Fiction & History Focus)",
                description: "Non-Fiction Bestseller Status, Inside Perspective/Historical Value, Deep Discount/Hardcover Sale, Political History",
                image: "data:image/jpeg;base64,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",
                link: "#",
                videoAds: [
                    {
                        title: "Official Biography/Memoir (Non-Fiction & History Focus)",
                        description: "Dick Cheney Memoir Sale, Best Political Biographies, Non-Fiction Bestsellers 2025, US Vice Presidents History",
                        video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4"
                    }
                ]
            },
            {
                id: 5,
                title: "The Unfiltered Look Behind the Scenes: Watch the Critically Acclaimed Dick Cheney Documentary NOW!",
                description: "Critically Acclaimed/High Rating, Exclusive Streaming Access, Free Trial/Subscription Sign-Up, Current Political Relevance.",
                image: "data:image/jpeg;base64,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",
                link: "#",
                videoAds: [
                    {
                        title: "Political Documentary or Streaming Access (Media & Current Events Focus)",
                        description: "Discover places you need to visit this year",
                        video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4"
                    }
                ]
            },
            {
                id: 6,
                title: "Stay Ahead of the News Cycle: Get Unbiased Political Analysis Trusted by Conservatives (75% OFF Annual Subscription)",
                description: "Subscription/Recurring Revenue, Political Alignment (Conservative/National Security), Deep Annual Discount, Exclusive Content Access.",
                image: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxISEhUQEhIQFRUVFRUVFRUVFRUVFRUVFRUWFhUVFRUYHSggGBolGxUVITEhJSkrLi4uFx8zODMsNygtLisBCgoKDg0OGhAQGisfHSUtLS0rLS0tLi0tLS0tLS0tLS0tLS0tLSstLS0tLS0tLSstLS0tLS0tLS0tLS0rLS0tLf/AABEIAKgBLAMBIgACEQEDEQH/xAAbAAABBQEBAAAAAAAAAAAAAAACAAEDBAUGB//EAEIQAAIBAgQCCAMFBgQFBQAAAAECAAMRBBIhMQVBBhMyUWFxgZEiUqEUQrHB0SMzYoLh8AcVQ1MWNKKy8XJ0g5LC/8QAGQEAAgMBAAAAAAAAAAAAAAAAAQMAAgQF/8QALBEAAgIBBAECBAYDAAAAAAAAAAECEQMEEiExQQVRExQyMxUiQmGBoZHR8P/aAAwDAQACEQMRAD8A84pbidnh+yPKcbSXUeYnZ0D8I8hM+DyaNR4JQIYgBh3iEKq/MPeaDKSCGBIPtKD7y+8Y8QpDd195CFm0cSi3F6A/1FkTcfw4/wBQSENSEJiP0oww+/I26XYfvMJDoIxnNN0zo8lY+hkTdNU5U2kIdXDWcY3TU8qTRh0wqnajASjtoQnEf8T4o7UR7yJ+kmM+RRJaCos9AWTLPMm6R43+ESNukGNP3wPSDci3w5ex6H0h/wCXeefWlPGcXxTLZ6tx3RYBWIuxvJdkcXHs0qCyQiDhV0kphAABHjxSABjGEYJkIDJaWGZgSAbDnsB5maPR3hX2hzfsIMzW3Pco8SZrYvDkfAVXtFFH3EC/vG/l213IPdE5Myi68jseLcrOZpYcHQkbePlfxmkmCoAWOYkbm49xylXGUUQgoTdCW31J5D29rySk47X9j+9YqWWQyOKN8gYnB07XUHzv+Uzmw1xofebfXKDY7HQjx5GUMVVUaDXx8N5RZZl3ijRkVaZGhkREnxNa9x3G4le95rhPcjNOG1jWiYR4jLiyJhAtJTAIkIWqcP8AzAbGoR5QAdJk/ePnMWF8s6WSClSOgwlfDk/ta1W3hm/KawxfCQP9dj/8v5mcYIVpocmBaSLN3EYvBfcp1PW/5mZtWrRO1M+v/mVbR7Sb2XWjxhNk5JBsvyiPHg3MYtLj9hrD5RF6CKEsG5l1psfsIDwEJR5RASRRKObGLBBeEEiSwgPfAQSZYiUmPjij7DXPefeGqxoaytsYoL2I2SQOsstIKktElFHGjSXOHqBTFjeUsdtLHCexNmLo4ev+4a2D2MmMiwY0MmaMMQEURjGEgxjGOYLSANro5xHqfVgT5D9DaWxxPKAX3II1HJnux9bmYGEOpHM9nuuOU6Gnh6VfCu5/0iFzAWK3UNbxFywPiDOfni1Ozfgpwo5/F1UZvhO97/UfgB7yGm2g8z+Nv785RrJlY2P6+0lwh+Bb8nIP80iXAZWXy1x4j+/195TxK66f2bwcVXtr37/39ZT+1HUHv/p+kNFbGxJtY+QP4SGk3KR4ircesCm9j/fOOhxyLkrLgiMYRzNJlAMCGYEhC3bSZB7R85rptMk9o+cwYO2deS5QYhCCIYE0MdFDxRCPaAZQo8e0UgUhWhARATco8FBoly3x8hCot9AnkjCrMZRJFERSxsdxCWKaNEUiRBJQJGrQs8U0y6HMIQLxwYEiwmkVSSNI6ksgMz8dtLHCuxK+P2k/CT8E14ujg+ofcNjBnQyZpBhDvJWMuYQTGvExgkyxBzBaIxiZAAmpbXunofD+CijRFDLapWy1cRYaBiPhT+UE38SZwWBrrTq06jrmVKiMy/MFYEj6TtMRxTG1HZkw4CvYpVLkrlOxGUEcu+8zam6SNmkSttkGO6Gq75j8JIswCjlbVTbS9t95lcU4PTpKwVrm4JB5W3nYcS4i6pY2zbEziuIZr375j3M2vGqs5viWn1mU7azS4mDfymQ80w5RjnwJ6mhh3/P6SI8/75QqZ/KM8CzSQ3hGRYfYSWPj0Il2AYJEMwCYSpaG0yfvHzmuu0ybfEfOYMHbOxLtBiGI6U7zouj/AEcFdXdnyhZrjBydIM80ccbkc6IU7an0Po5VPWkljbeWB0Ip57GoclvraX+XkJ/EcKOCAj2neL0ITJmzHeQ8Z6L0aVEMrfGNwfOT5eQY+o4m6RxaaEHxE7KjxrCimAQc1u47+0vL0Ywv7JCWzsMx32H/AJlqt0Rw9yVvbSNhhlEz5tXhyVdnBuoZi3eYurE9DXohQyFgDcQcX0bw3VWVSHHOH5dll6jj6VnnrKJAxnpx4DhEq0lanmDpf1AvIsPwLC1DnFOwV2078ptKS07ZePqcFzTPN0aTAz1Cj0cwruxFMAFdBHXhWGpLUY0g1tDpqIp6SXuNj6vDxFnl5MieWMYVztk7OY5fLlKzGY6pnXTtWUcdtJ+E9iQY7syfhXYmrF0cL1D7v8GtheckaRYXnJGjDAMTBiMCEg5jGNeMTIAYmdx0cwoq4VKhaqCmenfraiIpVwRZVNrlHt/KJwpncdAkw5w9brVDOKotrqq5Br6m/wD9YnOvyGjTOslFyjhmFNi9QVNTZstufPU3nPcZrBZr8f4zTA6qkCe/wnKcULVOVhMCVs6TdKjIxlUOTMYDUj1nSUeHEU2qHy+s58JeppNONmPImAq3v5R1Fnt4D8v6y5gUGZlPO4/SAlG5Y+JH1t+UvfYug8MdD4EycyvRBB1k5jcbtCcq5GMGOTBMYLLlPaZP3j5zXTaZDdo+c5+n7Z2ZrlE9Opadh0JZ2Dra6Nf0IE4tZocM4rVoAim1g283QnTKZ8LyY6j2d1g/gFEb5aje2s33bOfhHp6Ty6hxOpp8WxJHmZ3nD8MBTpsarZ3+ul5qhPd0cnUad46cmbeErDKyE8pmdJ6a/Z2YjyPrAo4SkarjO4CCzXvuReFW4UtRVRqjMmhGvfGXaEQSjJOyU4sdZQpWGtM6+gmr1euTS+9rzNbgdLNTcF7qPwmYldXx+RWqAAENe4vaG2uybFP6fCOowuIUZlJGoP5iAKemYlbGw3mUuDpVCxTOMrldbiSGnR6uxz6VAm53uIbKOCXRdxjUy1JlYHLcHXwlLhFVchFxc1KgGve0VHg9LNc5iLk2vE3CKFNnqBHIAzBBuDbcDvlXfZdbK22y79oWk4BZbi19e+EtMNXqVFqKUK2dSdNt55NxXHM1V2UuoJ2JN9JAuNqC9qj676nWZpalJ9HUx+lSavdVljiuUVqgXs52t7yizRXkbGYO2d5KopFfGH4TLPCuxKmL7JlrhXYmjH0cP1D7hqYbYyRpHh4RMsYRiYJMRMEmEg5MEmMTBJhIIxg5GxI8jaIx0QsQBzMhEdLw/hxfDJUN9aja/wAIFifcGZCViK/UMDZzZSd1dtVHrcC3iPGddSx9OlTSkpBFEEsTze2v9988+49jWNYGnq+dSoHz5gQvvYTn05ZGb1LbFHa8UwfV4QKF7VttSSdST3c5xK4TKfEt7C9hPROOcUCPVFgQg6pAR94i7sfWw9PGef4nEd1tzdv0lce5ukXmkykxAdj90MTf10AlmgqXzMwUnVhuL8yCNvKVKa3sx2+6P/1HdxNnwv3KKHll2qlI9moL8r8/WV2FpScgw8PWN8p17j+UMY7BOWFrgnMa0eCTGmUv0xMZx8Tec2kMxah+I+c52n7Z25+AxCBgKYc1DYoIGen9HsO32en1hBykFT6Xnl4l6lxOsFCCowUbCNxZNr5EavTSzRSi6PS2o1Kr1kYKua1iDyy7yzgsPkpqMwIQAE35zzMcYxF83WNe1vSMvEK+Ur1j2Judeccsy9jC/Tp1W5Hr9PEhstst128ZzNJ3XiOaoFGj2sdLTiEx9caio0arjazMHZ2LDnC89+CY/TpQvlcqj07g+L641eyCtRufK0pvXXITcf8AMD/uE88w+LqoSUdhm3sd4Bq1LZczWve1+ffJ8fjot+HfmfPB7HnCEEldbkawatVnztTK5yhABOm08jfH1za9RzbQa8oA4jWXUVHHLeF6hewtelS73IHiiOtVxUtmvrbaVbx6lQsSzEkncmBMMuWd/GmopMKATHgmVLMr4vaWuFdiVMXtLfC+xHQ6OHr/ALhpUTvCYyKkY7GExjkwSYJaMTCAe8YmCTGJhIOYg9tRAvGJhIbOGa1HPvcm/wDKLj/qsf5Zc6McDSmDj8VdVVS9NSNQv3Hsd2dyoVe4lu613oT0fFVeurXNENcUz2XIF/i/gFwSOZsNgwlPpHxxa1dVKl6KtmZfnaxAJ77X0H/q75m2/naX8/6OlihcFZl8S4icTmds2ZjfuuDzH0mYlBallPZpk5vHaw8TL2OxLVXOttFDHcIqqFVRoLmw/sTPr1ABlQWGw8T3nvMZDEkXlFXb5Fi6l/iGl9FHgNP6Smwlmuuvgug9JVdowpN8kbRqbWYecdpA8jEyNQxrwaTXUGPCY2aCmYrn4j5zZU6TEbtHznP0/bO1PtEiwxAWGJoGxCENYF44Mg0vU2EkFQTPzR80YpC/hl/rRA60SoHizSOYVjLfXx/tEp3j3g3F/hot9cJHVe8hvGvA5hWOhRRrx7yg0aM0cxjIBlbF7S3wvsSpi9pa4X2I2HRw9d9wvIYxMYGCYTGImMWgxjCAcmNeNeMTCQcmIsBqxAG+9rgGxt72g3kdfCFmFMdprA/wi17eg1MheEHJ8HoFTiRo8LwtNWHWYhKtRgN1pvXqFPcG3oZyXV3JRSAQLsx1Cjl6nuixNXqwiJmZrCnTU6mw0H6wmy0aeXQsTdm3u3O3gNhCopHVimlT/ko4p8oyqdB5anvPjKYezLf5h+MKrWLnWV2F3Ve9h7c/pAxEpexdxz9nxF7dwO0pgc5ZxBBYn29NhIqkJJcsheV2MsVBKrwCZGjhuyJJeBR7I8hCMJkfZoptMRu0fObdEaSk3CnLE23nO0/bOxmltpsqKYQMKvhXTQqfSRWb5W9jNe1lFrMaJbxXkevyt7GP6N7GTYy/zuMPNHzQAB/F7GS01Q7kj0k2MPzuL3BDR7ywMPS+cy1/l1Lq8/Xi/dpBtYfncXuZwMcQmRB9+DZfnk2sutbi9x7xrxEL8wkuDwbVWyUypNixJICoi9p3Y6Kg5k/mINrD85i9xqFJnYIilmY2CqLknwEFhYkXBsSLqQymxtow0I8RoZbqYumqNRw7fCwtVrEFXrDmiKdadHw7T/esLKK64bKodiuv7tds5BsT4IOZ79BqdDtZRa6Ft3x/YBFgCeew5kcz4DxgEyTqSTcspJ3/ACt3DwjGge9feTawx1cGvzSRUxe0t8L7ErYqkbcpYwX7sS8Ec3VzjOdouGAY1MxNLGYEmMTE0G8gB7xiYxMYmEhNQtq52UX8z90e/wCBmmcMuHopXclq1dQ4UclqWNJB3sy2cnuZR33zMalqaUtmqWZvDNog9jf1l77eMRjKtTdKQy0hyt2QfYaeFoUb8MdtLy/+/pEtKl1Smq9jVYeiD5V/WYuLrljLnFMRdrd0y2MjHZHXCCEbC0y9TKN8pP4f1gkwuE0HesuTSxuT3KN7+9oBPlImqUrSJpexyWc275VZYRklRTqmVt5NimkNMa+0Bmm+TVUcooo0JkNbDCalOZeHG00kMxaTydHXfpJ7DuEIIvyj2gLDUzac4MUl+VfaEKCfKvtBUw7yEF9nT5F9o6YNDsi+0cGR4nHdShq5c1raXtuQN7Ss21FtFoLdJJkh4en+2PaN9gpfIsatxAVKbDK6lkNr25i+4mNSLp2WYeunttMsdVfaNuTROL4f+Tb/AMvpf7axhw2j/trKNLibjcA/Qy3R4mh7V179L/hHLPB+TPLT5F4DPDMMAWcIiDVmN7AeAGrE7BRqTpIqeDV1K9X1VEkEUtM9QjZ8Qw3Pcg+Fb8zcySjUFRg7EfCf2dO4OTlmbvqEc9gNBzJLHYkrZEANR+yDsoG7t/CPqbCNTT6EtNdmXxHBUQRSpUlaq2wPZQfO/cPxl+l0apsAWGdiNWuo2uLBB2ALGw/W5nweEFMGxzM2rue057z4dw5SLHcVp02FK7ZtzZebaAXv3WkboKVpsg/yDDkXC/WL/h7D/KfeXqmG6y6k5AoV2axOmYJYAbm7CSU0sAvcLe0Caboji0kzE4jwSglMlVN5jU0CiwnU8XP7Mzlg0IEO0jYwmMjaU8lhjAJjkwDLAHJhUhdgDsSAfK+sivCRrEechF2S4xmq1GKAkhXqWHJaSNUJ8gFJkXRr4RUbwX8Z1/8AhhgUrNjy+/2J6Sj/ANwcjP5gLb+echgKZp03DCzZ8hHcUvce5h8m6Mry37DVnuSZVveTGRqJAy5YznSXuAswzBdzlH/cT+Mz6pmhQSrTGVMoZ9ySM2o2A3hRIfVY/FnIJUHaYzE98t1kdSQWQnmL8/ORVB3i0BXI9zK8KgPiA8YzCSYQXeAzvov3jXjxpYQa9B5oIZl4cTSSY9Iuzoa5/SWFMMGRKYambDnkohgyIGGDIQkBlLjZ/Yt5r+IlsGUuNn9i3mPxlMn0sZi+tFkfurbfAPwEzW856B0jpr9hV2VSwSkA1hmHwrcX5/1nAuR3/ScvZt4O5mzfFadVwCb94jg23/CCV8DFkgFDk+EKliGU3Um9gNbG4Gw8tT7yNQO+FlEKddAaT7L1PijcwD9DMzGoalcVdAt0uOYC2vJIwjFnn72KeCDTVUdNh2FRXCMtyaI1YD4RUDsTc7AJ9Y05kpJqWLqLsx9dfxjMeoSk212Ly6dyiop9Gnxj90ZygM3a+NNRChA15j9JkPgmGxB+n4zSs8JeTK9Pkj4ISZEWklVCNwRIGMN2Uqh9zYXJOwGpkeaeq/4fYCngcKeIV0ArVr9USfiTDkCxA2BYgm/y5fEQ8XwvDY8NWqIA52dDlbQka20bbmDvKPMk6HLTycNx5NeNedtT/wAOqtSpalUGS/xs/wAPVjvJF83kPw1lri3+HFSmhfCOtb4bN1gCG43ybjXx95ffH3KrBJnGcD4tUwdcYqnrcFKi8nRrXX3APmBJOM4talRnTZ2NT1fWBjMHilHV1aTJoQMwAU+TbH0MrU6aqAGa5Atpt7xhohGmRhYwXukzVhyVfrAPECAAABbuG/mechd7V2SUcCDrUOUchcBj532klWugY20J3Yak+p2lM4gHeQVjrCByS6DxiC/nKp7o9QyJTcwGecuQ2va8mwA1JlYy7gRoZBcnwWIxjxoRJp0jtNBDFFMml8m/W/pJlMkUxRTWYAxDBiikIFeU+Ln9kfMRRReX6GMw/cRpVOK1ThTRZsy5VtfUrYjY93LWYJbxPuIopzIc3Z3tYlGar2DW3efeM5uN/qI8UjM4lYAaW+pgu19Dmt4L+seKQgQcW5/9P6yGoBe4AB7yRr7RRSdEJFq9+8VRwRsT6GKKCiWQ0Sw3It4x6xBsQNeVooobJXgdX01I9NJXq0w33QR4i34b+sUUsm10VlFPhnV43pLTxWUY2ixCix6iqaeYeKEfmJ1/Q77E1JzhkqpTpts92tcBrBnLAsTfY6ad4iihTYf2DfiFTEE06fwUwSGca89kH3mk+MZFpinVqGlTUAWLftH/AK8z690UUukVk66Oe4lVpOhyIOotlbP8Vzy8jPLOKYbqqpTW26k81O36ekUUfhbuheQplrawS4MUU0iGyN4GeKKAW+Bma8AG0UUgBAzQwnZ9YooSsuiaNHihFH//2Q==",
                link: "#",
                videoAds: [
                    {
                        title: "Cooking Tutorials",
                        description: "Conservative News Subscription Deal, Political Commentary Annual Pass, National Security Analysis, Wall Street Journal Discount",
                        video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
                    }
                ]
            }
        ];

        const productsData = [
            {
                id: 1,
                title: "Wireless Headphones",
                price: "$89.99",
                description: "Premium sound quality with noise cancellation feature. Enjoy immersive audio experience with our latest wireless headphones.",
                image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                adLink: "#",
                videoAds: [
                    {
                        title: "Headphones Review",
                        description: "See why these are our best-selling headphones",
                        video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"
                    }
                ]
            },
            {
                id: 2,
                title: "Smart Watch",
                price: "$199.99",
                description: "Track your fitness and stay connected on the go. Monitor your health metrics and receive notifications directly on your wrist.",
                image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                adLink: "#",
                videoAds: [
                    {
                        title: "Smart Watch Features",
                        description: "Explore all the capabilities of our smart watch",
                        video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4"
                    }
                ]
            },
            {
                id: 3,
                title: "Laptop Backpack",
                price: "$49.99",
                description: "Durable and stylish backpack with laptop compartment. Perfect for work, travel, or everyday use with multiple organizational pockets.",
                image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                adLink: "#",
                videoAds: [
                    {
                        title: "Backpack Tour",
                        description: "See all the compartments and features",
                        video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4"
                    }
                ]
            },
            {
                id: 4,
                title: "Coffee Maker",
                price: "$129.99",
                description: "Brew the perfect cup of coffee every morning. Programmable settings and built-in grinder for the freshest coffee experience.",
                image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                adLink: "#",
                videoAds: [
                    {
                        title: "Coffee Maker Demo",
                        description: "Watch how to make the perfect cup of coffee",
                        video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4"
                    }
                ]
            },
            {
                id: 5,
                title: "Yoga Mat",
                price: "$29.99",
                description: "Non-slip premium yoga mat for your daily practice. Extra thick for comfort and joint support during your yoga sessions.",
                image: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                adLink: "#",
                videoAds: [
                    {
                        title: "Yoga Mat Review",
                        description: "See why this is the perfect yoga companion",
                        video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
                    }
                ]
            },
            {
                id: 6,
                title: "Bluetooth Speaker",
                price: "$79.99",
                description: "Portable speaker with crystal clear sound and long battery. Water-resistant design perfect for outdoor adventures and parties.",
                image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                adLink: "#",
                videoAds: [
                    {
                        title: "Speaker Sound Test",
                        description: "Experience the amazing sound quality",
                        video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"
                    }
                ]
            },

            







        ];












        // Visitor analytics data
        let analyticsData = {
            totalVisitors: 0,
            uniqueVisitors: new Set(),
            currentVisitors: 0,
            visitTimes: [],
            visitors: []
        };

        // Video ads state
        let videoAdsState = {
            currentVideoIndex: 0,
            isPlaying: false,
            currentVideo: null,
            autoPlayTimeout: null
        };

        // DOM Elements
        const pages = document.querySelectorAll('.page');
        const navLinks = document.querySelectorAll('.nav-link');
        const searchBox = document.querySelector('.search-box');
        const adsGrid = document.querySelector('.ads-grid');
        const productsGrid = document.querySelector('.products-grid');
        const visitorList = document.getElementById('visitor-list');
        const totalVisitorsEl = document.getElementById('total-visitors');
        const uniqueVisitorsEl = document.getElementById('unique-visitors');
        const currentVisitorsEl = document.getElementById('current-visitors');
        const avgTimeEl = document.getElementById('avg-time');
        const adModal = document.getElementById('adModal');
        const zoomAdImage = document.getElementById('zoomAdImage');
        const zoomAdTitle = document.getElementById('zoomAdTitle');
        const zoomAdDescription = document.getElementById('zoomAdDescription');
        const videoSlides = document.getElementById('videoSlides');
        const videoProgress = document.getElementById('videoProgress');
        const prevVideoBtn = document.getElementById('prevVideo');
        const nextVideoBtn = document.getElementById('nextVideo');
        const playPauseVideoBtn = document.getElementById('playPauseVideo');
        const closeModalBtn = document.querySelector('.close-modal');

        // Initialize the page
        document.addEventListener('DOMContentLoaded', function() {
            // Load ads and products
            renderAds(adsData);
            renderProducts(productsData);
            
            // Initialize analytics
            initializeAnalytics();
            
            // Set up event listeners
            setupEventListeners();

            // Add close modal event listener
            const closeAdModalBtn = document.getElementById('closeAdModal');
            if (closeAdModalBtn) {
                closeAdModalBtn.addEventListener('click', closeAdModal);
            }

            // Optional: Close modal when clicking outside
            const adModalEl = document.getElementById('adModal');
            if (adModalEl) {
                adModalEl.addEventListener('click', function(e) {
                    if (e.target === this) {
                        closeAdModal();
                    }
                });
            }
        });

        // Set up event listeners
        function setupEventListeners() {
            // Navigation
            navLinks.forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    const pageId = this.getAttribute('data-page');
                    switchPage(pageId);
                    
                    // Update active nav link
                    navLinks.forEach(l => l.classList.remove('active'));
                    this.classList.add('active');
                });
            });

            // Search functionality
            searchBox.addEventListener('input', function() {
                const searchTerm = this.value.toLowerCase();
                filterContent(searchTerm);
            });

            // Mobile menu
            const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
            mobileMenuBtn.addEventListener('click', function() {
                const nav = document.querySelector('nav');
                nav.classList.toggle('show');
            });

            // Zoom ad image
            zoomAdImage.addEventListener('click', function() {
                this.classList.toggle('zoomed');
            });

            // Video controls
            prevVideoBtn.addEventListener('click', goToPrevVideo);
            nextVideoBtn.addEventListener('click', goToNextVideo);
            playPauseVideoBtn.addEventListener('click', toggleVideoPlayback);

            // Close modal
            closeModalBtn.addEventListener('click', closeAdModal);
            adModal.addEventListener('click', (e) => {
                    if (e.target === adModal) {
                        closeAdModal();
                    }
                });

            // Keyboard controls for modal
            document.addEventListener('keydown', function(e) {
                if (adModal.classList.contains('active')) {
                    if (e.key === 'Escape') {
                        closeAdModal();
                    } else if (e.key === 'ArrowLeft') {
                        goToPrevVideo();
                    } else if (e.key === 'ArrowRight') {
                        goToNextVideo();
                    } else if (e.key === ' ') {
                        e.preventDefault();
                        toggleVideoPlayback();
                    }
                }
            });
        }

        // Switch between pages
        function switchPage(pageId) {
            pages.forEach(page => {
                page.classList.remove('active');
            });
            document.getElementById(pageId).classList.add('active');
        }

        // Render ads to the page
        function renderAds(ads) {
            adsGrid.innerHTML = '';
            ads.forEach(ad => {
                const adCard = document.createElement('div');
                adCard.className = 'ad-card';
                adCard.innerHTML = `
                    <div class="ad-image" style="background-image: url('${ad.image}')"></div>
                    <div class="ad-content">
                        <h3 class="ad-title">${ad.title}</h3>
                        <p class="ad-description">${ad.description}</p>
                        <div class="ad-link" data-ad-id="${ad.id}">View Ad</div>
                    </div>
                `;
                adsGrid.appendChild(adCard);
            });

            // Add click event to view ad buttons
            document.querySelectorAll('.ad-link').forEach(button => {
                button.addEventListener('click', function() {
                    const adId = parseInt(this.getAttribute('data-ad-id'));
                    const ad = adsData.find(a => a.id === adId);
                    if (ad) {
                        openAdModal(ad);
                    }
                });
            });
        }

        // Render products to the page
        function renderProducts(products) {
            productsGrid.innerHTML = '';
            products.forEach(product => {
                const productCard = document.createElement('div');
                productCard.className = 'product-card';
                productCard.innerHTML = `
                    <div class="product-image" style="background-image: url('${product.image}')"></div>
                    <div class="product-content">
                        <h3 class="product-title">${product.title}</h3>
                        <div class="product-price">${product.price}</div>
                        <p class="product-description">${product.description}</p>
                        <div class="product-actions">
                            <a href="#" class="product-btn buy-btn">Buy Now</a>
                            <div class="product-btn ad-btn" data-product-id="${product.id}">View Ad</div>
                        </div>
                    </div>
                `;
                productsGrid.appendChild(productCard);
            });

            // Add click event to view ad buttons
            document.querySelectorAll('.ad-btn').forEach(button => {
                button.addEventListener('click', function() {
                    const productId = parseInt(this.getAttribute('data-product-id'));
                    const product = productsData.find(p => p.id === productId);
                    if (product) {
                        openAdModal(product);
                    }
                });
            });
        }

        // Filter content based on search term
        function filterContent(searchTerm) {
            if (searchTerm.trim() === '') {
                renderAds(adsData);
                renderProducts(productsData);
                return;
            }

            const filteredAds = adsData.filter(ad => 
                ad.title.toLowerCase().includes(searchTerm) || 
                ad.description.toLowerCase().includes(searchTerm)
            );

            const filteredProducts = productsData.filter(product => 
                product.title.toLowerCase().includes(searchTerm) || 
                product.description.toLowerCase().includes(searchTerm)
            );

            renderAds(filteredAds);
            renderProducts(filteredProducts);
        }

        // Open ad modal with zoom and video ads
        function openAdModal(item) {
            // Reset zoom state
            zoomAdImage.classList.remove('zoomed');
            
            // Set ad content
            zoomAdImage.src = item.image;
            zoomAdImage.alt = item.title;
            zoomAdTitle.textContent = item.title;
            zoomAdDescription.textContent = item.description;
            
            // Render video ads
            renderVideoAds(item.videoAds);
            
            // Show modal
            adModal.classList.add('active');
            
            // Start auto-play for videos
            startVideoAutoPlay();
        }

        // Close ad modal
        function closeAdModal() {
            adModal.classList.remove('active');
            
            // Stop any playing video
            if (videoAdsState.currentVideo) {
                videoAdsState.currentVideo.pause();
                videoAdsState.isPlaying = false;
                updatePlayPauseButton();
            }
            
            // Clear auto-play timeout
            if (videoAdsState.autoPlayTimeout) {
                clearTimeout(videoAdsState.autoPlayTimeout);
            }
        }

        // Render video ads in the modal
        function renderVideoAds(videoAds) {
            videoSlides.innerHTML = '';
            videoProgress.innerHTML = '';
            
            if (!videoAds || videoAds.length === 0) {
                // If no video ads, show a placeholder
                videoSlides.innerHTML = `
                    <div class="video-slide">
                        <div style="background: #333; height: 300px; display: flex; align-items: center; justify-content: center; color: white;">
                            <p>No video ads available for this item</p>
                        </div>
                    </div>
                `;
                return;
            }
            
            videoAds.forEach((videoAd, index) => {
                // Create video slide
                const videoSlide = document.createElement('div');
                videoSlide.className = 'video-slide';
                videoSlide.innerHTML = `
                    <video>
                        <source src="${videoAd.video}" type="video/mp4">
                        Your browser does not support the video tag.
                    </video>
                    <div class="video-info">
                        <h4 class="video-title">${videoAd.title}</h4>
                        <p class="video-description">${videoAd.description}</p>
                    </div>
                `;
                videoSlides.appendChild(videoSlide);
                
                // Create progress dot
                const progressDot = document.createElement('div');
                progressDot.className = 'progress-dot';
                if (index === 0) progressDot.classList.add('active');
                progressDot.setAttribute('data-video-index', index);
                progressDot.addEventListener('click', function() {
                    goToVideo(index);
                });
                videoProgress.appendChild(progressDot);
            });
            
            // Reset video state
            videoAdsState.currentVideoIndex = 0;
            videoAdsState.isPlaying = false;
            updateVideoSlides();
            updatePlayPauseButton();
        }

        // Update video slides position
        function updateVideoSlides() {
            videoSlides.style.transform = `translateX(-${videoAdsState.currentVideoIndex * 100}%)`;
            
            // Update progress dots
            document.querySelectorAll('.progress-dot').forEach((dot, index) => {
                if (index === videoAdsState.currentVideoIndex) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });
            
            // Update current video reference
            const videos = videoSlides.querySelectorAll('video');
            videoAdsState.currentVideo = videos[videoAdsState.currentVideoIndex];
            
            // Reset play state
            videoAdsState.isPlaying = false;
            updatePlayPauseButton();
        }

        // Go to previous video
        function goToPrevVideo() {
            const videos = videoSlides.querySelectorAll('video');
            if (videos.length === 0) return;
            
            videoAdsState.currentVideoIndex--;
            if (videoAdsState.currentVideoIndex < 0) {
                videoAdsState.currentVideoIndex = videos.length - 1;
            }
            
            updateVideoSlides();
        }

        // Go to next video
        function goToNextVideo() {
            const videos = videoSlides.querySelectorAll('video');
            if (videos.length === 0) return;
            
            videoAdsState.currentVideoIndex++;
            if (videoAdsState.currentVideoIndex >= videos.length) {
                videoAdsState.currentVideoIndex = 0;
            }
            
            updateVideoSlides();
        }

        // Go to specific video
        function goToVideo(index) {
            const videos = videoSlides.querySelectorAll('video');
            if (index >= 0 && index < videos.length) {
                videoAdsState.currentVideoIndex = index;
                updateVideoSlides();
            }
        }

        // Toggle video playback
        function toggleVideoPlayback() {
            if (!videoAdsState.currentVideo) return;
            
            if (videoAdsState.isPlaying) {
                videoAdsState.currentVideo.pause();
                videoAdsState.isPlaying = false;
            } else {
                videoAdsState.currentVideo.play();
                videoAdsState.isPlaying = true;
                
                // When video ends, go to next
                videoAdsState.currentVideo.onended = function() {
                    goToNextVideo();
                };
            }
            
            updatePlayPauseButton();
        }

        // Update play/pause button
        function updatePlayPauseButton() {
            const icon = playPauseVideoBtn.querySelector('i');
            if (videoAdsState.isPlaying) {
                icon.className = 'fas fa-pause';
            } else {
                icon.className = 'fas fa-play';
            }
        }

        // Start auto-play for videos
        function startVideoAutoPlay() {
            // Clear any existing timeout
            if (videoAdsState.autoPlayTimeout) {
                clearTimeout(videoAdsState.autoPlayTimeout);
            }
            
            // Set timeout to auto-play first video after 2 seconds
            videoAdsState.autoPlayTimeout = setTimeout(() => {
                if (videoAdsState.currentVideo && !videoAdsState.isPlaying) {
                    toggleVideoPlayback();
                }
            }, 2000);
        }

        // Initialize analytics functionality
        function initializeAnalytics() {
            // Check if we have existing analytics data in localStorage
            const storedAnalytics = localStorage.getItem('adlinkAnalytics');
            if (storedAnalytics) {
                const parsedData = JSON.parse(storedAnalytics);
                analyticsData.totalVisitors = parsedData.totalVisitors;
                analyticsData.uniqueVisitors = new Set(parsedData.uniqueVisitors);
                analyticsData.visitTimes = parsedData.visitTimes;
                analyticsData.visitors = parsedData.visitors;
            }

            // Generate a unique visitor ID for this session
            let visitorId = localStorage.getItem('visitorId');
            if (!visitorId) {
                visitorId = 'visitor_' + Math.random().toString(36).substr(2, 9);
                localStorage.setItem('visitorId', visitorId);
            }

            // Record this visit
            recordVisit(visitorId);
            
            // Update analytics display
            updateAnalyticsDisplay();
            
            // Set up periodic updates
            setInterval(updateAnalyticsDisplay, 5000);
        }

        // Record a visit
        function recordVisit(visitorId) {
            const now = new Date();
            const visitTime = now.getTime();
            
            // Add to unique visitors
            analyticsData.uniqueVisitors.add(visitorId);
            
            // Increment total visitors
            analyticsData.totalVisitors++;
            
            // Add visit time
            analyticsData.visitTimes.push(visitTime);
            
            // Add visitor details
            const visitorDetails = {
                id: visitorId,
                time: visitTime,
                location: getVisitorLocation(),
                timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
                userAgent: navigator.userAgent
            };
            
            analyticsData.visitors.unshift(visitorDetails);
            
            // Keep only last 50 visitors for display
            if (analyticsData.visitors.length > 50) {
                analyticsData.visitors = analyticsData.visitors.slice(0, 50);
            }
            
            // Save to localStorage
            saveAnalyticsData();
            
            // Update current visitors count
            updateCurrentVisitors();
        }

        // Get visitor location (simplified - in a real app, you'd use an IP geolocation service)
        function getVisitorLocation() {
            // This is a simplified version. In a real application, you would:
            // 1. Use an IP geolocation API
            // 2. Request location permission from the user
            // 3. Fall back to timezone-based estimation
            
            // For demo purposes, we'll return a random location from a list
            const locations = [
                "New York, USA", "London, UK", "Tokyo, Japan", "Sydney, Australia",
                "Berlin, Germany", "Paris, France", "Toronto, Canada", "São Paulo, Brazil"
            ];
            
            return locations[Math.floor(Math.random() * locations.length)];
        }

        // Update current visitors count
        function updateCurrentVisitors() {
            const now = new Date().getTime();
            const fifteenMinutesAgo = now - (15 * 60 * 1000);
            
            // Count visitors who visited in the last 15 minutes as "current"
            analyticsData.currentVisitors = analyticsData.visitTimes.filter(
                time => time > fifteenMinutesAgo
            ).length;
        }

        // Calculate average time on site
        function calculateAverageTime() {
            if (analyticsData.visitTimes.length < 2) return 0;
            
            // For demo purposes, we'll calculate a random average between 2-8 minutes
            // In a real app, you would track when users leave the site
            return Math.floor(Math.random() * 7) + 2;
        }

        // Update analytics display
        function updateAnalyticsDisplay() {
            // Update visitor counts
            totalVisitorsEl.textContent = analyticsData.totalVisitors.toLocaleString();
            uniqueVisitorsEl.textContent = analyticsData.uniqueVisitors.size.toLocaleString();
            currentVisitorsEl.textContent = analyticsData.currentVisitors;
            avgTimeEl.textContent = calculateAverageTime() + 'm';
            
            // Update visitor list
            updateVisitorList();
        }

        // Update visitor list display
        function updateVisitorList() {
            visitorList.innerHTML = '';
            
            analyticsData.visitors.slice(0, 10).forEach(visitor => {
                const visitTime = new Date(visitor.time);
                const timeString = visitTime.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
                const dateString = visitTime.toLocaleDateString();
                
                const visitorItem = document.createElement('div');
                visitorItem.className = 'visitor-item';
                visitorItem.innerHTML = `
                    <div class="visitor-info">
                        <div class="visitor-avatar">${visitor.id.charAt(0).toUpperCase()}</div>
                        <div class="visitor-details">
                            <h4>${visitor.id}</h4>
                            <p>${visitor.location} • ${visitor.timezone}</p>
                        </div>
                    </div>
                    <div class="visitor-time">${dateString} ${timeString}</div>
                `;
                visitorList.appendChild(visitorItem);
            });
        }

        // Save analytics data to localStorage
        function saveAnalyticsData() {
            const dataToSave = {
                totalVisitors: analyticsData.totalVisitors,
                uniqueVisitors: Array.from(analyticsData.uniqueVisitors),
                visitTimes: analyticsData.visitTimes,
                visitors: analyticsData.visitors
            };
            
            localStorage.setItem('adlinkAnalytics', JSON.stringify(dataToSave));
        }



  /*        ==============================
            Blog Posts Data with Media
        ============================== */



        // Sample blog posts data with images and videos
        const blogPosts = [
            {
                id: 1,
                title: "Getting Started with Web Development",
                content: "Web development is the work involved in developing a website for the Internet or an intranet. Web development can range from developing a simple single static page of plain text to complex web applications, electronic businesses, and social network services. In this comprehensive guide, we'll explore the fundamental technologies that power the web: HTML, CSS, and JavaScript. You'll learn how to structure content with HTML, style it with CSS, and add interactivity with JavaScript. We'll also cover responsive design principles to ensure your websites look great on all devices, from desktop computers to mobile phones. By the end of this tutorial, you'll have the skills to create your own basic website and understand the core concepts that underpin modern web development.",
                fullContent: `
                    <p>Web development is the work involved in developing a website for the Internet or an intranet. Web development can range from developing a simple single static page of plain text to complex web applications, electronic businesses, and social network services.</p>
                    
                    <h3>HTML: The Structure of the Web</h3>
                    <p>HTML (HyperText Markup Language) is the standard markup language for documents designed to be displayed in a web browser. It provides the structure of a webpage, defining elements like headings, paragraphs, links, and images.</p>
                    
                    <h3>CSS: Styling the Web</h3>
                    <p>CSS (Cascading Style Sheets) is used to describe the presentation of a document written in HTML. CSS describes how elements should be rendered on screen, on paper, in speech, or on other media.</p>
                    
                    <h3>JavaScript: Adding Interactivity</h3>
                    <p>JavaScript is a programming language that enables interactive web pages. It is an essential part of web applications and is supported by all modern web browsers without the need for plug-ins.</p>
                    
                    <h3>Responsive Design</h3>
                    <p>Responsive web design makes your web page look good on all devices. It uses CSS and HTML to resize, hide, shrink, enlarge, or move the content to make it look good on any screen.</p>
                    
                    <p>By mastering these fundamental technologies, you'll be well on your way to becoming a proficient web developer capable of creating modern, responsive websites.</p>
                `,
                author: "Jane Smith",
                date: "October 15, 2023",
                category: "Web Development",
                media: {
                    type: "slideshow",
                    items: [
                        {
                            type: "image",
                            url: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
                            alt: "Web development workspace with code editor",
                            title: "Modern Development Environment",
                            description: "A clean, organized workspace is essential for productive coding sessions."
                        },
                        {
                            type: "image", 
                            url: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
                            alt: "HTML code on a screen",
                            title: "Clean HTML Structure",
                            description: "Well-structured HTML is the foundation of every great website."
                        },
                        {
                            type: "video",
                            url: "https://www.youtube.com/embed/qz0aGYrrlhU",
                            title: "Web Development Tutorial",
                            description: "Watch this video to see web development in action."
                        }
                    ],
                    button1: { text: "Read Blog", action: "read" },
                    button2: { text: "Buy Course", action: "buy" }
                }
            },
            {
                id: 2,
                title: "The Future of Artificial Intelligence",
                content: "Artificial intelligence is intelligence demonstrated by machines, as opposed to the natural intelligence displayed by animals including humans. Leading AI textbooks define the field as the study of intelligent agents. In this exploration of AI's future, we'll examine how machine learning algorithms are transforming industries from healthcare to finance. We'll discuss the ethical considerations of increasingly autonomous systems and consider what the rise of AI might mean for the future of work. The pace of advancement in AI research has accelerated dramatically in recent years, with breakthroughs in natural language processing, computer vision, and reinforcement learning pushing the boundaries of what's possible.",
                fullContent: `
                    <p>Artificial intelligence is intelligence demonstrated by machines, as opposed to the natural intelligence displayed by animals including humans. Leading AI textbooks define the field as the study of intelligent agents.</p>
                    
                    <h3>Machine Learning Revolution</h3>
                    <p>Machine learning, a subset of AI, has seen remarkable progress in recent years. Algorithms can now recognize patterns in data that were previously undetectable to humans, leading to breakthroughs in fields like medicine, where AI can diagnose diseases from medical images with accuracy rivaling human experts.</p>
                    
                    <h3>Natural Language Processing</h3>
                    <p>Advances in natural language processing have enabled AI systems to understand and generate human language with unprecedented fluency. From chatbots to translation services, these technologies are breaking down communication barriers and creating new possibilities for human-computer interaction.</p>
                    
                    <h3>Computer Vision</h3>
                    <p>Computer vision algorithms can now identify objects, people, and activities in images and videos with remarkable accuracy. This technology powers everything from facial recognition systems to autonomous vehicles, and continues to improve at a rapid pace.</p>
                    
                    <h3>Ethical Considerations</h3>
                    <p>As AI systems become more powerful and autonomous, important ethical questions emerge. How do we ensure these systems align with human values? What safeguards are needed to prevent misuse? These questions require careful consideration from technologists, policymakers, and society as a whole.</p>
                    
                    <p>The future of AI holds tremendous promise, but also significant challenges. By approaching this technology with both optimism and caution, we can work toward a future where AI enhances human capabilities and addresses some of our most pressing problems.</p>
                `,
                author: "John Doe",
                date: "October 10, 2023",
                category: "AI",
                media: {
                    type: "video",
                    url: "https://www.youtube.com/embed/ad79nYk2keg",
                    title: "AI Technology Overview",
                    description: "Watch this video to understand the latest advancements in AI technology.",
                    button1: { text: "Watch Video", action: "watch" },
                    button2: { text: "View Demo", action: "demo" }
                }
            },
            {
                id: 3,
                title: "Mastering CSS Grid Layout",
                content: "CSS Grid Layout is a two-dimensional layout system for the web. It lets you lay content out in rows and columns, and has many features that make building complex layouts straightforward. In this deep dive into CSS Grid, we'll explore how to create responsive layouts without the need for media queries, how to position elements precisely within the grid, and how to use advanced features like grid template areas to create sophisticated page structures. We'll also compare CSS Grid with Flexbox to help you understand when to use each layout method. With practical examples and real-world use cases, you'll learn how to leverage the full power of CSS Grid in your projects.",
                fullContent: `
                    <p>CSS Grid Layout is a two-dimensional layout system for the web. It lets you lay content out in rows and columns, and has many features that make building complex layouts straightforward.</p>
                    
                    <h3>Grid Fundamentals</h3>
                    <p>At its core, CSS Grid involves defining a grid container and then placing grid items within that container. The container becomes a grid when you set its display property to grid or inline-grid. From there, you can define the structure of your grid using properties like grid-template-columns and grid-template-rows.</p>
                    
                    <h3>Responsive Grids</h3>
                    <p>One of the most powerful features of CSS Grid is its ability to create responsive layouts without media queries. Using the repeat() function with auto-fit or auto-fill, along with minmax() values, you can create grids that automatically adjust to available space.</p>
                    
                    <h3>Grid Template Areas</h3>
                    <p>Grid template areas provide a visual way to define your layout. By naming areas of your grid and then assigning elements to those areas, you can create complex layouts that are easy to understand and maintain.</p>
                    
                    <h3>Alignment and Spacing</h3>
                    <p>CSS Grid offers powerful alignment capabilities through properties like justify-items, align-items, justify-content, and align-content. These properties give you precise control over how grid items are positioned within their cells and how the grid as a whole is aligned within its container.</p>
                    
                    <h3>Grid vs. Flexbox</h3>
                    <p>While both CSS Grid and Flexbox are powerful layout tools, they serve different purposes. Flexbox is ideal for one-dimensional layouts (either a row or a column), while Grid is designed for two-dimensional layouts (rows and columns together). Understanding when to use each will make you a more effective CSS developer.</p>
                    
                    <p>With practice, CSS Grid can transform how you approach web layout, enabling designs that were difficult or impossible with previous CSS layout methods.</p>
                `,
                author: "Sarah Johnson",
                date: "October 5, 2023",
                category: "CSS",
                media: {
                    type: "slideshow",
                    items: [
                        {
                            type: "image",
                            url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
                            alt: "CSS Grid layout example",
                            title: "CSS Grid in Action",
                            description: "See how CSS Grid creates complex layouts with clean, maintainable code."
                        },
                        {
                            type: "image",
                            url: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
                            alt: "CSS code example",
                            title: "Clean CSS Code",
                            description: "Well-organized CSS makes maintaining and scaling your projects much easier."
                        }
                    ],
                    button1: { text: "Read Tutorial", action: "read" },
                    button2: { text: "Download Code", action: "download" }
                }
            }
        ];

        // Sample comments data
        const sampleComments = [
            {
                id: 1,
                postId: 1,
                author: "Alex Johnson",
                avatar: "https://randomuser.me/api/portraits/men/32.jpg",
                text: "This is a great introduction to web development! I especially liked the section on responsive design.",
                date: "October 16, 2023"
            },
            {
                id: 2,
                postId: 1,
                author: "Maria Garcia",
                avatar: "https://randomuser.me/api/portraits/women/44.jpg",
                text: "As a beginner, I found this very helpful. The examples were clear and easy to follow.",
                date: "October 17, 2023"
            },
            {
                id: 3,
                postId: 2,
                author: "David Chen",
                avatar: "https://randomuser.me/api/portraits/men/22.jpg",
                text: "The future of AI is both exciting and concerning. We need to ensure ethical development.",
                date: "October 12, 2023"
            },
            {
                id: 4,
                postId: 3,
                author: "Lisa Wong",
                avatar: "https://randomuser.me/api/portraits/women/68.jpg",
                text: "CSS Grid has completely changed how I approach layouts. This tutorial explains it perfectly!",
                date: "October 7, 2023"
            }
        ];

        // Initialize localStorage if not present
        function initializeStorage() {
            if (!localStorage.getItem('blogLikes')) {
                localStorage.setItem('blogLikes', JSON.stringify({}));
            }
            
            if (!localStorage.getItem('blogComments')) {
                // Initialize with sample comments
                const commentsByPost = {};
                sampleComments.forEach(comment => {
                    if (!commentsByPost[comment.postId]) {
                        commentsByPost[comment.postId] = [];
                    }
                    commentsByPost[comment.postId].push(comment);
                });
                localStorage.setItem('blogComments', JSON.stringify(commentsByPost));
            }
        }

        // Get likes from localStorage
        function getLikes() {
            return JSON.parse(localStorage.getItem('blogLikes'));
        }

        // Save likes to localStorage
        function saveLikes(likes) {
            localStorage.setItem('blogLikes', JSON.stringify(likes));
        }

        // Get comments from localStorage
        function getComments() {
            return JSON.parse(localStorage.getItem('blogComments'));
        }

        // Save comments to localStorage
        function saveComments(comments) {
            localStorage.setItem('blogComments', JSON.stringify(comments));
        }

        // Toggle like for a post
        function toggleLike(postId) {
            const likes = getLikes();
            
            if (likes[postId]) {
                likes[postId] = false;
            } else {
                likes[postId] = true;
            }
            
            saveLikes(likes);
            updateLikeButton(postId);
        }

        // Update like button appearance
        function updateLikeButton(postId) {
            const likes = getLikes();
            const likeBtn = document.querySelector(`.like-btn[data-post-id="${postId}"]`);
            const likeCount = document.querySelector(`.like-count[data-post-id="${postId}"]`);
            
            if (likes[postId]) {
                likeBtn.classList.add('liked');
                likeCount.textContent = '1 like';
            } else {
                likeBtn.classList.remove('liked');
                likeCount.textContent = '0 likes';
            }
        }

        // Toggle comments section visibility
        function toggleComments(postId) {
            const commentsSection = document.querySelector(`.comments-section[data-post-id="${postId}"]`);
            commentsSection.classList.toggle('active');
        }

        // Add a comment to a post
        function addComment(postId, commentText) {
            if (!commentText.trim()) return;
            
            const comments = getComments();
            if (!comments[postId]) {
                comments[postId] = [];
            }
            
            comments[postId].push({
                id: Date.now(),
                author: "You",
                avatar: "https://randomuser.me/api/portraits/men/1.jpg",
                text: commentText,
                date: new Date().toLocaleDateString()
            });
            
            saveComments(comments);
            displayComments(postId);
            
            // Clear the comment input
            document.querySelector(`.comment-input[data-post-id="${postId}"]`).value = '';
        }

        // Display comments for a post
        function displayComments(postId) {
            const comments = getComments();
            const commentsList = document.querySelector(`.comments-list[data-post-id="${postId}"]`);
            
            commentsList.innerHTML = '';
            
            if (comments[postId] && comments[postId].length > 0) {
                comments[postId].forEach(comment => {
                    const commentElement = document.createElement('div');
                    commentElement.className = 'comment';
                    commentElement.innerHTML = `
                        <img src="${comment.avatar}" alt="${comment.author}" class="comment-avatar">
                        <div class="comment-content">
                            <div class="comment-author">${comment.author}</div>
                            <div class="comment-text">${comment.text}</div>
                            <div class="comment-date">${comment.date}</div>
                        </div>
                    `;
                    commentsList.appendChild(commentElement);
                });
            } else {
                commentsList.innerHTML = '<p>No comments yet. Be the first to comment!</p>';
            }
        }

        // Show comment preview on hover
        function showCommentPreview(comment, event) {
            const preview = document.getElementById('commentPreview');
            preview.innerHTML = `
                <div class="comment">
                    <img src="${comment.avatar}" alt="${comment.author}" class="comment-avatar">
                    <div class="comment-content">
                        <div class="comment-author">${comment.author}</div>
                        <div class="comment-text">${comment.text}</div>
                        <div class="comment-date">${comment.date}</div>
                    </div>
                </div>
            `;
            
            // Position the preview near the cursor
            preview.style.left = (event.clientX + 10) + 'px';
            preview.style.top = (event.clientY + 10) + 'px';
            preview.classList.add('active');
        }

        // Hide comment preview
        function hideCommentPreview() {
            const preview = document.getElementById('commentPreview');
            preview.classList.remove('active');
        }

        // Show share modal
        function showShareModal(postId) {
            const shareModal = document.querySelector('.share-modal');
            shareModal.classList.add('active');
            
            // Set up share buttons (in a real app, these would have proper sharing URLs)
            const shareOptions = document.querySelectorAll('.share-option');
            shareOptions.forEach(option => {
                option.onclick = function() {
                    alert(`Sharing post ${postId} on ${this.querySelector('span').textContent}`);
                    closeShareModal();
                };
            });
        }

        // Close share modal
        function closeShareModal() {
            const shareModal = document.querySelector('.share-modal');
            shareModal.classList.remove('active');
        }

        // Handle media button click
        function handleMediaButton(action, postId) {
            switch(action) {
                case 'read':
                    showFullBlog(postId);
                    break;
                case 'buy':
                    alert(`Redirecting to purchase course for post ${postId}`);
                    break;
                case 'watch':
                    alert(`Playing video for post ${postId}`);
                    break;
                case 'demo':
                    alert(`Showing demo for post ${postId}`);
                    break;
                case 'download':
                    alert(`Downloading code for post ${postId}`);
                    break;
                default:
                    console.log(`Action ${action} for post ${postId}`);
            }
        }

        // Show full blog in modal
        function showFullBlog(postId) {
            const post = blogPosts.find(p => p.id === postId);
            if (!post) return;
            
            // Set modal title
            document.getElementById('modalTitle').textContent = post.title;
            
            // Set modal meta information
            document.getElementById('modalMeta').innerHTML = `
                <span>By ${post.author}</span>
                <span>${post.date}</span>
                <span>${post.category}</span>
            `;
            
            // Set modal content
            document.getElementById('modalFullContent').innerHTML = post.fullContent || post.content;
            
            // Set modal media
            const modalMedia = document.getElementById('modalMedia');
            modalMedia.innerHTML = '';
            
            if (post.media.type === 'slideshow') {
                // For slideshow posts, show the first image in the modal
                const firstItem = post.media.items[0];
                if (firstItem.type === 'image') {
                    modalMedia.innerHTML = `
                        <img src="${firstItem.url}" alt="${firstItem.alt}" class="modal-image" data-media-type="image" data-title="${firstItem.title}" data-description="${firstItem.description}">
                    `;
                } else if (firstItem.type === 'video') {
                    modalMedia.innerHTML = `
                        <iframe src="${firstItem.url}" class="modal-video" frameborder="0" allowfullscreen data-media-type="video" data-title="${firstItem.title}" data-description="${firstItem.description}"></iframe>
                    `;
                }
            } else if (post.media.type === 'video') {
                modalMedia.innerHTML = `
                    <iframe src="${post.media.url}" class="modal-video" frameborder="0" allowfullscreen data-media-type="video" data-title="${post.media.title}" data-description="${post.media.description}"></iframe>
                `;
            } else if (post.media.type === 'image') {
                modalMedia.innerHTML = `
                    <img src="${post.media.url}" alt="${post.media.alt}" class="modal-image" data-media-type="image" data-title="${post.media.title}" data-description="${post.media.description}">
                `;
            }
            
            // Show the modal
            document.getElementById('blogModal').classList.add('active');
        }

        // Close blog modal
        function closeBlogModal() {
            document.getElementById('blogModal').classList.remove('active');
        }

        // Show fullscreen viewer
        function showFullscreenViewer(mediaElement) {
            const viewer = document.getElementById('fullscreenViewer');
            const viewerMedia = document.getElementById('viewerMedia');
            const viewerTitle = document.getElementById('viewerTitle');
            const viewerDescription = document.getElementById('viewerDescription');
            
            // Clear previous content
            viewerMedia.innerHTML = '';
            
            const mediaType = mediaElement.getAttribute('data-media-type');
            const title = mediaElement.getAttribute('data-title');
            const description = mediaElement.getAttribute('data-description');
            
            if (mediaType === 'image') {
                const imgSrc = mediaElement.src;
                viewerMedia.innerHTML = `
                    <img src="${imgSrc}" class="fullscreen-image">
                `;
            } else if (mediaType === 'video') {
                const videoSrc = mediaElement.src;
                viewerMedia.innerHTML = `
                    <iframe src="${videoSrc}" class="fullscreen-video" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                `;
            }
            
            // Set caption
            viewerTitle.textContent = title;
            viewerDescription.textContent = description;
            
            // Show viewer
            viewer.classList.add('active');
            
            // Auto-play videos
            if (mediaType === 'video') {
                setTimeout(() => {
                    const iframe = viewerMedia.querySelector('iframe');
                    if (iframe) {
                        // For YouTube videos, we can't auto-play due to browser restrictions
                        // In a real implementation, you might use the YouTube API
                    }
                }, 500);
            }
        }

        // Close fullscreen viewer
        function closeFullscreenViewer() {
            document.getElementById('fullscreenViewer').classList.remove('active');
        }

        // Initialize slideshow for a post
        function initSlideshow(postId) {
            const post = blogPosts.find(p => p.id === postId);
            if (!post || post.media.type !== 'slideshow') return;
            
            const slideshow = document.querySelector(`.media-slideshow[data-post-id="${postId}"]`);
            if (!slideshow) return;
            
            const slides = slideshow.querySelectorAll('.media-slide');
            let currentSlide = 0;
            
            // Function to show a specific slide
            function showSlide(index) {
                // Remove active class from all slides
                slides.forEach(slide => {
                    slide.classList.remove('active', 'zooming');
                });
                
                // Add active class to current slide
                slides[index].classList.add('active');
                
                // Start zoom animation after a short delay
                setTimeout(() => {
                    slides[index].classList.add('zooming');
                }, 500);
            }
            
            // Function to go to next slide
            function nextSlide() {
                currentSlide = (currentSlide + 1) % slides.length;
                showSlide(currentSlide);
            }
            
            // Show first slide initially
            showSlide(currentSlide);
            
            // Auto-advance slides every 5 seconds
            const slideInterval = setInterval(nextSlide, 5000);
            
            // Return function to clear interval if needed
            return () => clearInterval(slideInterval);
        }

        // Render blog posts
        function renderBlogPosts() {
            const postsContainer = document.querySelector('.posts-container');
            postsContainer.innerHTML = '';
            
            blogPosts.forEach(post => {
                const likes = getLikes();
                const isLiked = likes[post.id] || false;
                
                // Create media element based on type
                let mediaElement = '';
                if (post.media) {
                    if (post.media.type === 'slideshow') {
                        let slidesHTML = '';
                        post.media.items.forEach((item, index) => {
                            if (item.type === 'image') {
                                slidesHTML += `
                                    <img src="${item.url}" alt="${item.alt}" class="media-slide ${index === 0 ? 'active' : ''}" 
                                         data-media-type="image" data-title="${item.title}" data-description="${item.description}">
                                `;
                            } else if (item.type === 'video') {
                                slidesHTML += `
                                    <iframe src="${item.url}" class="media-slide post-video ${index === 0 ? 'active' : ''}" 
                                        frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                                        allowfullscreen data-media-type="video" data-title="${item.title}" data-description="${item.description}">
                                    </iframe>
                                `;
                            }
                        });
                        
                        mediaElement = `
                            <div class="post-media">
                                <div class="media-slideshow" data-post-id="${post.id}">
                                    ${slidesHTML}
                                </div>
                                <div class="media-overlay">
                                    <h3 class="media-title">${post.media.items[0].title}</h3>
                                    <p class="media-description">${post.media.items[0].description}</p>
                                    <div class="media-actions">
                                        <button class="btn btn-primary" data-action="${post.media.button1.action}" data-post-id="${post.id}">
                                            ${post.media.button1.text}
                                        </button>
                                        <button class="btn btn-secondary" data-action="${post.media.button2.action}" data-post-id="${post.id}">
                                            ${post.media.button2.text}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        `;
                    } else if (post.media.type === 'video') {
                        mediaElement = `
                            <div class="post-media">
                                <iframe 
                                    src="${post.media.url}" 
                                    class="post-video"
                                    title="${post.media.title}"
                                    frameborder="0" 
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                                    allowfullscreen data-media-type="video" data-title="${post.media.title}" data-description="${post.media.description}">
                                </iframe>
                                <div class="media-overlay">
                                    <h3 class="media-title">${post.media.title}</h3>
                                    <p class="media-description">${post.media.description}</p>
                                    <div class="media-actions">
                                        <button class="btn btn-primary" data-action="${post.media.button1.action}" data-post-id="${post.id}">
                                            ${post.media.button1.text}
                                        </button>
                                        <button class="btn btn-secondary" data-action="${post.media.button2.action}" data-post-id="${post.id}">
                                            ${post.media.button2.text}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        `;
                    } else if (post.media.type === 'image') {
                        mediaElement = `
                            <div class="post-media">
                                <img src="${post.media.url}" alt="${post.media.alt}" class="post-image" 
                                     data-media-type="image" data-title="${post.media.title}" data-description="${post.media.description}">
                                <div class="media-overlay">
                                    <h3 class="media-title">${post.media.title}</h3>
                                    <p class="media-description">${post.media.description}</p>
                                    <div class="media-actions">
                                        <button class="btn btn-primary" data-action="${post.media.button1.action}" data-post-id="${post.id}">
                                            ${post.media.button1.text}
                                        </button>
                                        <button class="btn btn-secondary" data-action="${post.media.button2.action}" data-post-id="${post.id}">
                                            ${post.media.button2.text}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        `;
                    }
                }
                
                const postElement = document.createElement('article');
                postElement.className = 'post';
                postElement.innerHTML = `
                    <div class="post-header">
                        <h2 class="post-title">${post.title}</h2>
                        <div class="post-meta">
                            <span>By ${post.author}</span>
                            <span>${post.date}</span>
                            <span>${post.category}</span>
                        </div>
                    </div>
                    ${mediaElement}
                    <div class="post-content">
                        <p>${post.content}</p>
                        <div class="see-more-overlay">
                            <button class="see-more-btn" data-post-id="${post.id}">See More</button>
                        </div>
                    </div>
                    <div class="post-actions">
                        <button class="action-btn like-btn ${isLiked ? 'liked' : ''}" data-post-id="${post.id}">
                            <i class="fas fa-heart"></i> <span class="like-count" data-post-id="${post.id}">${isLiked ? '1 like' : '0 likes'}</span>
                        </button>
                        <button class="action-btn comment-btn" data-post-id="${post.id}">
                            <i class="fas fa-comment"></i> Comment
                        </button>
                        <button class="action-btn share-btn" data-post-id="${post.id}">
                            <i class="fas fa-share-alt"></i> Share
                        </button>
                    </div>
                    <div class="comments-section" data-post-id="${post.id}">
                        <div class="comments-list" data-post-id="${post.id}"></div>
                        <form class="comment-form" data-post-id="${post.id}">
                            <textarea class="comment-input" data-post-id="${post.id}" placeholder="Add a comment..."></textarea>
                            <button type="submit" class="comment-submit">Post Comment</button>
                        </form>
                    </div>
                `;
                
                postsContainer.appendChild(postElement);
                
                // Display existing comments
                displayComments(post.id);
                
                // Initialize slideshow if applicable
                if (post.media.type === 'slideshow') {
                    setTimeout(() => initSlideshow(post.id), 100);
                }
            });
            
            // Add event listeners
            document.querySelectorAll('.like-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    const postId = parseInt(this.getAttribute('data-post-id'));
                    toggleLike(postId);
                });
            });
            
            document.querySelectorAll('.comment-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    const postId = parseInt(this.getAttribute('data-post-id'));
                    toggleComments(postId);
                });
            });
            
            document.querySelectorAll('.share-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    const postId = parseInt(this.getAttribute('data-post-id'));
                    showShareModal(postId);
                });
            });
            
            document.querySelectorAll('.comment-form').forEach(form => {
                form.addEventListener('submit', function(e) {
                    e.preventDefault();
                    const postId = parseInt(this.getAttribute('data-post-id'));
                    const commentInput = this.querySelector('.comment-input');
                    addComment(postId, commentInput.value);
                });
            });
            
            document.querySelectorAll('.btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    const action = this.getAttribute('data-action');
                    const postId = parseInt(this.getAttribute('data-post-id'));
                    handleMediaButton(action, postId);
                });
            });
            
            document.querySelectorAll('.see-more-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    const postId = parseInt(this.getAttribute('data-post-id'));
                    showFullBlog(postId);
                });
            });
            
            // Add click events for media elements
            document.querySelectorAll('.post-media img, .post-media iframe, .media-slide, .modal-media img, .modal-media iframe').forEach(media => {
                media.addEventListener('click', function(e) {
                    e.stopPropagation();
                    showFullscreenViewer(this);
                });
            });
            
            // Add hover events for comments
            document.addEventListener('mouseover', function(e) {
                const commentElement = e.target.closest('.comment');
                if (commentElement) {
                    const comments = getComments();
                    const commentAuthor = commentElement.querySelector('.comment-author').textContent;
                    const commentText = commentElement.querySelector('.comment-text').textContent;
                    
                    // Find the matching comment in our data
                    let matchedComment = null;
                    for (const postId in comments) {
                        const postComments = comments[postId];
                        for (const comment of postComments) {
                            if (comment.author === commentAuthor && comment.text === commentText) {
                                matchedComment = comment;
                                break;
                            }
                        }
                        if (matchedComment) break;
                    }
                    
                    if (matchedComment) {
                        showCommentPreview(matchedComment, e);
                    }
                }
            });
            
            document.addEventListener('mouseout', function(e) {
                if (!e.target.closest('.comment-preview') && !e.target.closest('.comment')) {
                    hideCommentPreview();
                }
            });
            
            document.getElementById('closeModal').addEventListener('click', closeBlogModal);
            document.getElementById('closeShareModal').addEventListener('click', closeShareModal);
            document.getElementById('closeViewer').addEventListener('click', closeFullscreenViewer);
            
            // Close modals when clicking outside
            document.getElementById('blogModal').addEventListener('click', function(e) {
                if (e.target === this) {
                    closeBlogModal();
                }
            });
            
            document.getElementById('fullscreenViewer').addEventListener('click', function(e) {
                if (e.target === this) {
                    closeFullscreenViewer();
                }
            });
        }

        // Initialize the blog
        function initBlog() {
            initializeStorage();
            renderBlogPosts();
        }

        // Start the blog when the page loads
        document.addEventListener('DOMContentLoaded', initBlog);