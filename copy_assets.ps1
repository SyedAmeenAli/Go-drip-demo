$src = "C:\Users\Ameen\Downloads"
$dest = "C:\Users\Ameen\OneDrive\Desktop\Go Dripp\public\assets\flow"

New-Item -ItemType Directory -Force -Path "$dest\hero"
New-Item -ItemType Directory -Force -Path "$dest\custom-prints"
New-Item -ItemType Directory -Force -Path "$dest\store"
New-Item -ItemType Directory -Force -Path "$dest\products"
New-Item -ItemType Directory -Force -Path "$dest\categories"
New-Item -ItemType Directory -Force -Path "$dest\looks"
New-Item -ItemType Directory -Force -Path "$dest\campaign"

Copy-Item "$src\Broken frame storyboard assets.jpeg" -Destination "$dest\hero\hero-frame-01-storefront.jpeg" -Force
Copy-Item "$src\Broken frame storyboard assets (1).jpeg" -Destination "$dest\hero\hero-frame-02-fabric-texture.jpeg" -Force
Copy-Item "$src\Broken frame storyboard assets (2).jpeg" -Destination "$dest\hero\hero-frame-03-cap-accessory.jpeg" -Force
Copy-Item "$src\Broken frame storyboard assets (3).jpeg" -Destination "$dest\hero\hero-frame-04-model-fit.jpeg" -Force
Copy-Item "$src\Broken frame storyboard assets (4).jpeg" -Destination "$dest\hero\hero-frame-05-urban-fit.jpeg" -Force
Copy-Item "$src\Broken frame storyboard assets (5).jpeg" -Destination "$dest\hero\hero-frame-06-product-rack.jpeg" -Force
Copy-Item "$src\Broken frame storyboard assets (6).jpeg" -Destination "$dest\hero\hero-frame-07-denim-stack.jpeg" -Force
Copy-Item "$src\Hero campaign stills (1).jpeg" -Destination "$dest\hero\hero-frame-08-final-campaign.jpeg" -Force
Copy-Item "$src\Hero campaign stills (2).jpeg" -Destination "$dest\campaign\campaign-model-full-body.jpeg" -Force

Copy-Item "$src\Custom print explainer visuals (1).jpeg" -Destination "$dest\custom-prints\custom-print-final-result.jpeg" -Force
Copy-Item "$src\Custom print explainer visuals (2).jpeg" -Destination "$dest\custom-prints\custom-print-upload-artwork.jpeg" -Force
Copy-Item "$src\Custom print explainer visuals (3).jpeg" -Destination "$dest\custom-prints\custom-print-mockup-review.jpeg" -Force
Copy-Item "$src\Custom print explainer visuals (4).jpeg" -Destination "$dest\custom-prints\custom-print-garment-options.jpeg" -Force
Copy-Item "$src\Custom print explainer visuals (5).jpeg" -Destination "$dest\custom-prints\custom-print-process-studio.jpeg" -Force
Copy-Item "$src\Store atmosphere video loop.mp4" -Destination "$dest\store\store-atmosphere-loop.mp4" -Force

Copy-Item "$src\products 1 (1).jpeg" -Destination "$dest\products\cap-alpine-detail.jpeg" -Force
Copy-Item "$src\products 1 (2).jpeg" -Destination "$dest\products\cap-black-front.jpeg" -Force
Copy-Item "$src\products 1 (3).jpeg" -Destination "$dest\products\cap-blue-side.jpeg" -Force
Copy-Item "$src\products 1 (4).jpeg" -Destination "$dest\products\cap-blue-back.jpeg" -Force
Copy-Item "$src\products 1 (5).jpeg" -Destination "$dest\products\jersey-elevate-front.jpeg" -Force
Copy-Item "$src\products 1 (6).jpeg" -Destination "$dest\products\jersey-aurora-front.jpeg" -Force
Copy-Item "$src\products 1 (7).jpeg" -Destination "$dest\products\jersey-avalanche-detail.jpeg" -Force
Copy-Item "$src\products 1 (8).jpeg" -Destination "$dest\products\jersey-silva-back.jpeg" -Force
Copy-Item "$src\products 1 (9).jpeg" -Destination "$dest\products\shirt-collar-detail.jpeg" -Force
Copy-Item "$src\products 1 (10).jpeg" -Destination "$dest\products\shirt-black-front.jpeg" -Force
Copy-Item "$src\products 1 (11).jpeg" -Destination "$dest\products\shirt-navy-front.jpeg" -Force
Copy-Item "$src\products 1 (12).jpeg" -Destination "$dest\products\jeans-denim-detail.jpeg" -Force
Copy-Item "$src\products 1 (13).jpeg" -Destination "$dest\products\shirt-navy-back.jpeg" -Force
Copy-Item "$src\products 1 (14).jpeg" -Destination "$dest\products\jeans-grey-front.jpeg" -Force
Copy-Item "$src\products 1 (15).jpeg" -Destination "$dest\products\tee-fabric-seam-detail.jpeg" -Force
Copy-Item "$src\products 1 (16).jpeg" -Destination "$dest\products\tee-cream-front.jpeg" -Force
Copy-Item "$src\products 1 (17).jpeg" -Destination "$dest\products\tee-cream-back.jpeg" -Force
Copy-Item "$src\products 1 (18).jpeg" -Destination "$dest\products\tee-cream-alt.jpeg" -Force
