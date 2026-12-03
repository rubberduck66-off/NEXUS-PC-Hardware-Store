const categories = {
  gpu: { name: 'Graphics cards', short: 'GRAPHICS / GPU', desc: 'The frame makers. Find the power to render every idea in full detail.' },
  cpu: { name: 'Processors', short: 'PROCESSING / CPU', desc: 'The thinking core. Choose a processor built to keep every part moving.' },
  ram: { name: 'Memory', short: 'MEMORY / RAM', desc: 'Move at the speed of thought with responsive, high-bandwidth memory.' },
  motherboards: { name: 'Motherboards', short: 'FOUNDATION / BOARD', desc: 'Where it all connects. A solid foundation for every component.' },
  storage: { name: 'Storage', short: 'STORAGE / NVME', desc: 'Space to go further. Fast, dependable storage for your growing world.' },
  cooling: { name: 'Cooling', short: 'THERMALS / COOLING', desc: 'Keep your build composed when the workload gets serious.' },
  cases: { name: 'Cases', short: 'ENCLOSURES / CASES', desc: 'Give your build a home, with room to grow and breathe.' },
  'power-supplies': { name: 'Power supplies', short: 'POWER / PSU', desc: 'Clean, reliable power is the current that connects it all.' }
};
Object.assign(categories, {
  monitors: { name: 'Monitors', short: 'DISPLAYS / MONITORS', desc: 'Find a display for sharp work, smooth play, and everything between.' },
  laptops: { name: 'Laptops', short: 'PORTABLE / LAPTOPS', desc: 'Portable performance for gaming, study, and creative work.' },
  desktops: { name: 'Gaming PCs', short: 'READY BUILDS / DESKTOPS', desc: 'Ready-to-play systems with balanced parts and room to grow.' },
  keyboards: { name: 'Keyboards', short: 'INPUT / KEYBOARDS', desc: 'Mechanical and wireless keyboards for every desk and play style.' },
  mice: { name: 'Mice', short: 'INPUT / MICE', desc: 'Accurate sensors and comfortable shapes for work and gaming.' },
  headsets: { name: 'Headsets', short: 'AUDIO / HEADSETS', desc: 'Clear team chat and immersive sound for your setup.' },
  audio: { name: 'Speakers & microphones', short: 'AUDIO / DESK SOUND', desc: 'Bring your voice and your games clearly to every call.' },
  controllers: { name: 'Controllers', short: 'INPUT / CONTROLLERS', desc: 'Gamepads and controllers for PC play from your desk or couch.' },
  chairs: { name: 'Gaming chairs', short: 'ERGONOMICS / CHAIRS', desc: 'Comfortable seating for long sessions at your battle station.' },
  networking: { name: 'Networking', short: 'NETWORK / CONNECTIVITY', desc: 'Reliable wired and wireless connections for your home setup.' },
  accessories: { name: 'PC accessories', short: 'EXTRAS / ACCESSORIES', desc: 'Cables, hubs, stands, and useful finishing touches.' }
});
const products = [
  { id: 'gpu-5080', cat: 'gpu', name: 'TUF Gaming GeForce RTX 5080 OC', brand: 'ASUS', price: 1099.99, rating: 4.9, stock: 'In stock', desc: '16GB GDDR7 · 2.6 GHz boost · Triple fan', badge: 'TOP PICK', art: 'gpu' },
  { id: 'gpu-5070', cat: 'gpu', name: 'Nexus RTX 5070 Ti Studio', brand: 'NEXUS SELECT', price: 749.99, rating: 4.8, stock: 'In stock', desc: '16GB GDDR7 · Dual BIOS · 3-slot', badge: 'NEW ARRIVAL', art: 'gpu' },
  { id: 'gpu-rx7900', cat: 'gpu', name: 'Radeon RX 7900 XTX Reference', brand: 'AMD', price: 899.99, rating: 4.7, stock: 'Low stock', desc: '24GB GDDR6 · 2.3 GHz boost · Reference cooling', art: 'gpu' },
  { id: 'gpu-5060', cat: 'gpu', name: 'Nexus RTX 5060 Compact', brand: 'NEXUS SELECT', price: 399.99, rating: 4.6, stock: 'In stock', desc: '12GB GDDR7 · SFF ready · Dual fan', art: 'gpu' },
  { id: 'cpu-ryzen', cat: 'cpu', name: 'AMD Ryzen 9 9950X', brand: 'AMD', price: 549.99, rating: 4.9, stock: 'In stock', desc: '16 cores · 32 threads · 5.7 GHz boost', badge: 'TOP PICK', art: 'cpu' },
  { id: 'cpu-intel', cat: 'cpu', name: 'Intel Core Ultra 9 285K', brand: 'INTEL', price: 589.99, rating: 4.7, stock: 'In stock', desc: '24 cores · 5.7 GHz turbo · Unlocked', art: 'cpu' },
  { id: 'cpu-ryzen7', cat: 'cpu', name: 'AMD Ryzen 7 9800X3D', brand: 'AMD', price: 479.99, rating: 4.9, stock: 'Low stock', desc: '8 cores · 3D V-Cache · 5.2 GHz', badge: 'GAMER FAVOURITE', art: 'cpu' },
  { id: 'ram-vengeance', cat: 'ram', name: 'Vengeance DDR5 32GB Kit', brand: 'CORSAIR', price: 119.99, rating: 4.7, stock: 'In stock', desc: '2 × 16GB · 6400 MT/s · CL32', art: 'ram' },
  { id: 'ram-fury', cat: 'ram', name: 'Fury Beast RGB 64GB Kit', brand: 'KINGSTON', price: 189.99, rating: 4.8, stock: 'In stock', desc: '2 × 32GB · 6000 MT/s · CL30', badge: 'TOP PICK', art: 'ram' },
  { id: 'board-aorus', cat: 'motherboards', name: 'AORUS X870E Master', brand: 'GIGABYTE', price: 499.99, rating: 4.8, stock: 'In stock', desc: 'AM5 · DDR5 · Wi-Fi 7 · PCIe 5.0', art: 'board' },
  { id: 'board-tuf', cat: 'motherboards', name: 'TUF Gaming Z890-Plus WiFi', brand: 'ASUS', price: 319.99, rating: 4.6, stock: 'In stock', desc: 'LGA 1851 · DDR5 · Wi-Fi 7', art: 'board' },
  { id: 'ssd-990', cat: 'storage', name: '990 PRO NVMe 2TB', brand: 'SAMSUNG', price: 169.99, rating: 4.9, stock: 'In stock', desc: 'PCIe 4.0 · 7,450 MB/s · Heatsink', badge: 'TOP PICK', art: 'ssd' },
  { id: 'ssd-sn850', cat: 'storage', name: 'Black SN850X 4TB', brand: 'WD_BLACK', price: 299.99, rating: 4.8, stock: 'In stock', desc: 'PCIe 4.0 · 7,300 MB/s · M.2 2280', art: 'ssd' },
  { id: 'cooler-kraken', cat: 'cooling', name: 'Kraken Elite 360 RGB', brand: 'NZXT', price: 279.99, rating: 4.7, stock: 'In stock', desc: '360mm AIO · LCD display · 3 fans', art: 'cooler' },
  { id: 'cooler-peerless', cat: 'cooling', name: 'Peerless Assassin 120 SE', brand: 'THERMALRIGHT', price: 39.99, rating: 4.8, stock: 'In stock', desc: 'Dual tower · 6 heat pipes · Quiet fans', badge: 'VALUE PICK', art: 'cooler' },
  { id: 'case-h9', cat: 'cases', name: 'H9 Flow Dual-Chamber', brand: 'NZXT', price: 159.99, rating: 4.7, stock: 'In stock', desc: 'Mid tower · Panoramic glass · E-ATX', art: 'case' },
  { id: 'case-4000', cat: 'cases', name: '4000D Airflow', brand: 'CORSAIR', price: 104.99, rating: 4.8, stock: 'In stock', desc: 'Mid tower · High-airflow front · ATX', art: 'case' },
  { id: 'psu-rm850', cat: 'power-supplies', name: 'RM850x Shift 850W', brand: 'CORSAIR', price: 149.99, rating: 4.8, stock: 'In stock', desc: '80+ Gold · Fully modular · ATX 3.1', art: 'psu' },
  { id: 'psu-focus', cat: 'power-supplies', name: 'FOCUS GX-1000 1000W', brand: 'SEASONIC', price: 189.99, rating: 4.7, stock: 'In stock', desc: '80+ Gold · Fully modular · 12-year warranty', art: 'psu' },
  { id: 'gpu-4090', cat: 'gpu', name: 'GeForce RTX 4090 Gaming X Trio', brand: 'MSI', price: 1799.99, rating: 4.9, stock: 'Low stock', desc: '24GB GDDR6X · Tri Frozr 3 · 4K gaming', badge: 'ENTHUSIAST', art: 'gpu' },
  { id: 'gpu-4080s', cat: 'gpu', name: 'GeForce RTX 4080 SUPER Windforce', brand: 'GIGABYTE', price: 999.99, rating: 4.8, stock: 'In stock', desc: '16GB GDDR6X · WINDFORCE cooling · DLSS 3', art: 'gpu' },
  { id: 'gpu-7900gre', cat: 'gpu', name: 'Radeon RX 7900 GRE Hellhound', brand: 'POWER COLOR', price: 579.99, rating: 4.7, stock: 'In stock', desc: '16GB GDDR6 · Triple fan · 1440p gaming', badge: 'VALUE PICK', art: 'gpu' },
  { id: 'gpu-7800xt', cat: 'gpu', name: 'Radeon RX 7800 XT Nitro+', brand: 'SAPPHIRE', price: 499.99, rating: 4.7, stock: 'In stock', desc: '16GB GDDR6 · Tri-X cooling · PCIe 4.0', art: 'gpu' },
  { id: 'gpu-7600', cat: 'gpu', name: 'Radeon RX 7600 Challenger', brand: 'ASROCK', price: 259.99, rating: 4.5, stock: 'In stock', desc: '8GB GDDR6 · Dual fan · Compact design', art: 'gpu' },
  { id: 'gpu-4070s', cat: 'gpu', name: 'GeForce RTX 4070 SUPER Dual', brand: 'ASUS', price: 599.99, rating: 4.8, stock: 'Low stock', desc: '12GB GDDR6X · Ada Lovelace · 2.5-slot', art: 'gpu' },
  { id: 'cpu-ryzen5', cat: 'cpu', name: 'AMD Ryzen 5 9600X', brand: 'AMD', price: 249.99, rating: 4.7, stock: 'In stock', desc: '6 cores · 12 threads · AM5 · 65W TDP', badge: 'VALUE PICK', art: 'cpu' },
  { id: 'cpu-ryzen9x3d', cat: 'cpu', name: 'AMD Ryzen 9 7950X3D', brand: 'AMD', price: 579.99, rating: 4.8, stock: 'In stock', desc: '16 cores · 3D V-Cache · AM5', art: 'cpu' },
  { id: 'cpu-ryzen7-7700', cat: 'cpu', name: 'AMD Ryzen 7 7700', brand: 'AMD', price: 279.99, rating: 4.6, stock: 'In stock', desc: '8 cores · 16 threads · Wraith Prism included', art: 'cpu' },
  { id: 'cpu-ultra7', cat: 'cpu', name: 'Intel Core Ultra 7 265K', brand: 'INTEL', price: 379.99, rating: 4.6, stock: 'In stock', desc: '20 cores · LGA 1851 · Unlocked', art: 'cpu' },
  { id: 'cpu-i5', cat: 'cpu', name: 'Intel Core i5-14600K', brand: 'INTEL', price: 289.99, rating: 4.7, stock: 'Low stock', desc: '14 cores · 20 threads · LGA 1700', art: 'cpu' },
  { id: 'cpu-i7', cat: 'cpu', name: 'Intel Core i7-14700K', brand: 'INTEL', price: 389.99, rating: 4.7, stock: 'In stock', desc: '20 cores · 28 threads · 5.6 GHz turbo', art: 'cpu' },
  { id: 'ram-vengeance64', cat: 'ram', name: 'Vengeance DDR5 64GB Kit', brand: 'CORSAIR', price: 209.99, rating: 4.8, stock: 'In stock', desc: '2 × 32GB · 6000 MT/s · AMD EXPO', art: 'ram' },
  { id: 'ram-ripjaws', cat: 'ram', name: 'Ripjaws S5 DDR5 32GB Kit', brand: 'G.SKILL', price: 104.99, rating: 4.6, stock: 'In stock', desc: '2 × 16GB · 6000 MT/s · Low profile', art: 'ram' },
  { id: 'ram-trident', cat: 'ram', name: 'Trident Z5 Neo RGB 32GB', brand: 'G.SKILL', price: 134.99, rating: 4.8, stock: 'In stock', desc: '2 × 16GB · DDR5-6000 · CL30 · EXPO', badge: 'TOP PICK', art: 'ram' },
  { id: 'ram-fury32', cat: 'ram', name: 'Fury Beast DDR5 32GB Kit', brand: 'KINGSTON', price: 99.99, rating: 4.6, stock: 'Low stock', desc: '2 × 16GB · 5600 MT/s · Plug and play', art: 'ram' },
  { id: 'ram-pro', cat: 'ram', name: 'Pro 32GB DDR4 Kit', brand: 'TEAMGROUP', price: 59.99, rating: 4.5, stock: 'In stock', desc: '2 × 16GB · 3200 MT/s · CL16', art: 'ram' },
  { id: 'board-b650', cat: 'motherboards', name: 'B650 Tomahawk WiFi', brand: 'MSI', price: 219.99, rating: 4.8, stock: 'In stock', desc: 'AM5 · DDR5 · Wi-Fi 6E · 2.5G LAN', badge: 'TOP PICK', art: 'board' },
  { id: 'board-b650e', cat: 'motherboards', name: 'B650E-F Gaming WiFi', brand: 'ASUS', price: 279.99, rating: 4.7, stock: 'In stock', desc: 'AM5 · PCIe 5.0 · DDR5 · Wi-Fi 6E', art: 'board' },
  { id: 'board-b760', cat: 'motherboards', name: 'B760M DS3H AX DDR5', brand: 'GIGABYTE', price: 149.99, rating: 4.5, stock: 'In stock', desc: 'LGA 1700 · Micro-ATX · Wi-Fi 6E', art: 'board' },
  { id: 'board-z790', cat: 'motherboards', name: 'Z790 AORUS Elite AX', brand: 'GIGABYTE', price: 249.99, rating: 4.7, stock: 'Low stock', desc: 'LGA 1700 · DDR5 · Wi-Fi 6E · ATX', art: 'board' },
  { id: 'board-x670e', cat: 'motherboards', name: 'ProArt X670E-Creator WiFi', brand: 'ASUS', price: 449.99, rating: 4.8, stock: 'In stock', desc: 'AM5 · 10G LAN · USB4 · PCIe 5.0', art: 'board' },
  { id: 'ssd-990-1tb', cat: 'storage', name: '990 PRO NVMe 1TB', brand: 'SAMSUNG', price: 109.99, rating: 4.8, stock: 'In stock', desc: 'PCIe 4.0 · 7,450 MB/s · M.2 2280', art: 'ssd' },
  { id: 'ssd-p3', cat: 'storage', name: 'P3 Plus NVMe 2TB', brand: 'CRUCIAL', price: 119.99, rating: 4.7, stock: 'In stock', desc: 'PCIe 4.0 · Up to 5,000 MB/s · M.2 2280', badge: 'VALUE PICK', art: 'ssd' },
  { id: 'ssd-sn770', cat: 'storage', name: 'Black SN770 NVMe 1TB', brand: 'WD_BLACK', price: 79.99, rating: 4.7, stock: 'In stock', desc: 'PCIe 4.0 · 5,150 MB/s · Gaming SSD', art: 'ssd' },
  { id: 'ssd-t700', cat: 'storage', name: 'T700 Gen5 NVMe 2TB', brand: 'CRUCIAL', price: 269.99, rating: 4.8, stock: 'Low stock', desc: 'PCIe 5.0 · Up to 12,400 MB/s · Heatsink', art: 'ssd' },
  { id: 'ssd-sata', cat: 'storage', name: '870 EVO SATA SSD 2TB', brand: 'SAMSUNG', price: 159.99, rating: 4.8, stock: 'In stock', desc: '2.5-inch SATA · 560 MB/s · 5-year warranty', art: 'ssd' },
  { id: 'cooler-lt720', cat: 'cooling', name: 'LS720 SE 360mm AIO', brand: 'DEEPCOOL', price: 109.99, rating: 4.7, stock: 'In stock', desc: '360mm liquid cooler · ARGB · AM5/LGA1700', art: 'cooler' },
  { id: 'cooler-240', cat: 'cooling', name: 'Liquid Freezer III 240', brand: 'ARCTIC', price: 89.99, rating: 4.8, stock: 'In stock', desc: '240mm AIO · VRM fan · Offset mounting', badge: 'TOP PICK', art: 'cooler' },
  { id: 'cooler-u12', cat: 'cooling', name: 'NH-U12S Redux', brand: 'NOCTUA', price: 54.99, rating: 4.8, stock: 'In stock', desc: 'Single tower · 120mm quiet fan · 4 heat pipes', art: 'cooler' },
  { id: 'cooler-fan', cat: 'cooling', name: 'P12 PWM PST 5-pack', brand: 'ARCTIC', price: 34.99, rating: 4.7, stock: 'In stock', desc: '120mm PWM · Daisy-chain · 200–1800 RPM', art: 'cooler' },
  { id: 'cooler-ls520', cat: 'cooling', name: 'LS520 SE 240mm AIO', brand: 'DEEPCOOL', price: 89.99, rating: 4.6, stock: 'Low stock', desc: '240mm liquid cooler · ARGB · Dual chamber pump', art: 'cooler' },
  { id: 'case-pop', cat: 'cases', name: 'Pop Air RGB Mid-Tower', brand: 'FRACTAL DESIGN', price: 89.99, rating: 4.7, stock: 'In stock', desc: 'ATX · Mesh front · 3 RGB fans included', badge: 'VALUE PICK', art: 'case' },
  { id: 'case-north', cat: 'cases', name: 'North Mesh Mid-Tower', brand: 'FRACTAL DESIGN', price: 139.99, rating: 4.8, stock: 'In stock', desc: 'ATX · Walnut front · High airflow', art: 'case' },
  { id: 'case-011', cat: 'cases', name: 'O11 Dynamic EVO', brand: 'LIAN LI', price: 159.99, rating: 4.8, stock: 'In stock', desc: 'ATX · Dual chamber · Tempered glass', art: 'case' },
  { id: 'case-air903', cat: 'cases', name: 'Air 903 MAX', brand: 'MONTECH', price: 74.99, rating: 4.6, stock: 'In stock', desc: 'E-ATX · Mesh · 4 × 140mm ARGB fans', art: 'case' },
  { id: 'case-fractal', cat: 'cases', name: 'Meshify 2 Compact', brand: 'FRACTAL DESIGN', price: 119.99, rating: 4.7, stock: 'Low stock', desc: 'ATX · Mesh front · Removable top panel', art: 'case' },
  { id: 'psu-750', cat: 'power-supplies', name: 'RM750e 750W', brand: 'CORSAIR', price: 99.99, rating: 4.7, stock: 'In stock', desc: '80+ Gold · Fully modular · ATX 3.0', badge: 'VALUE PICK', art: 'psu' },
  { id: 'psu-1000', cat: 'power-supplies', name: 'RM1000x Shift 1000W', brand: 'CORSAIR', price: 199.99, rating: 4.8, stock: 'In stock', desc: '80+ Gold · Side connections · ATX 3.1', art: 'psu' },
  { id: 'psu-bequiet', cat: 'power-supplies', name: 'Pure Power 12 M 850W', brand: 'BE QUIET!', price: 129.99, rating: 4.8, stock: 'In stock', desc: '80+ Gold · Modular · Native 12VHPWR', art: 'psu' },
  { id: 'psu-650', cat: 'power-supplies', name: 'Focus GX-650 ATX 3.0', brand: 'SEASONIC', price: 99.99, rating: 4.6, stock: 'Low stock', desc: '80+ Gold · Fully modular · 12-year warranty', art: 'psu' },
  { id: 'psu-1200', cat: 'power-supplies', name: 'Vertex GX-1200 1200W', brand: 'SEASONIC', price: 259.99, rating: 4.8, stock: 'In stock', desc: '80+ Gold · ATX 3.0 · PCIe 5.0 ready', art: 'psu' }
];
const departmentItems = {
  monitors: [['TUF Gaming VG27AQ 27-inch', 'ASUS', 329.99, 'QHD · IPS · 170Hz · Adaptive Sync'], ['Odyssey G5 32-inch Curved', 'SAMSUNG', 279.99, 'QHD · VA · 165Hz · 1ms'], ['UltraGear 27GR83Q', 'LG', 399.99, 'QHD · IPS · 240Hz · HDR'], ['G27Q 27-inch Gaming Monitor', 'GIGABYTE', 239.99, 'QHD · IPS · 144Hz · FreeSync']],
  laptops: [['TUF Gaming A15 RTX 4060', 'ASUS', 1199.99, 'Ryzen 7 · RTX 4060 · 16GB · 1TB SSD'], ['LOQ 15IRX9 Gaming Laptop', 'LENOVO', 999.99, 'Core i7 · RTX 4060 · 16GB · 144Hz'], ['Katana 15 B13V Gaming Laptop', 'MSI', 1099.99, 'Core i7 · RTX 4060 · 16GB · 1TB SSD'], ['Nitro V 16 Gaming Laptop', 'ACER', 1049.99, 'Ryzen 7 · RTX 4060 · 16GB · 165Hz']],
  desktops: [['Nexus Core Gaming Build', 'NEXUS SELECT', 1499.99, 'Ryzen 5 · RTX 4060 · 32GB · 1TB NVMe', 'TOP PICK'], ['Nexus Creator Tower', 'NEXUS SELECT', 2199.99, 'Ryzen 7 · RTX 4070 SUPER · 32GB · 2TB NVMe'], ['Nexus Entry Gaming PC', 'NEXUS SELECT', 899.99, 'Ryzen 5 · Radeon graphics · 16GB · 1TB NVMe', 'VALUE PICK'], ['Nexus Performance Build', 'NEXUS SELECT', 2799.99, 'Ryzen 7 · RTX 4080 SUPER · 32GB · 2TB NVMe']],
  keyboards: [['K70 RGB PRO Mechanical', 'CORSAIR', 159.99, 'Full-size · Cherry MX · RGB · USB'], ['BlackWidow V4 X', 'RAZER', 129.99, 'Mechanical · RGB · Macro keys'], ['G915 TKL Wireless', 'LOGITECH', 199.99, 'Low-profile · LIGHTSPEED wireless'], ['K552 Kumara Mechanical', 'REDRAGON', 44.99, 'TKL · Red switches · RGB', 'VALUE PICK']],
  mice: [['G502 X LIGHTSPEED', 'LOGITECH', 139.99, 'Wireless · HERO 25K sensor · 13 controls'], ['DeathAdder V3 Pro', 'RAZER', 149.99, 'Wireless · 30K DPI · Ergonomic'], ['Viper V3 Hyperspeed', 'RAZER', 69.99, 'Wireless · 30K DPI · Up to 280 hours'], ['M711 Cobra Gaming Mouse', 'REDRAGON', 29.99, 'Wired · RGB · 10,000 DPI', 'VALUE PICK']],
  headsets: [['Cloud III Wireless', 'HYPERX', 169.99, 'Wireless · DTS spatial audio · 120-hour battery'], ['BlackShark V2 Pro', 'RAZER', 199.99, 'Wireless · Detachable mic · 70-hour battery'], ['HS80 RGB USB Headset', 'CORSAIR', 119.99, 'USB · Dolby Atmos · Broadcast microphone'], ['G435 LIGHTSPEED Wireless', 'LOGITECH', 69.99, 'Wireless · Bluetooth · Lightweight']],
  audio: [['Yeti USB Microphone', 'LOGITECH', 119.99, 'USB condenser · Multiple pickup patterns'], ['SoloCast USB Microphone', 'HYPERX', 59.99, 'USB condenser · Tap-to-mute'], ['Pebble V3 Desktop Speakers', 'CREATIVE', 39.99, 'USB-C · Bluetooth · Compact stereo'], ['Razer Seiren Mini', 'RAZER', 49.99, 'USB condenser · Compact desk microphone']],
  controllers: [['Xbox Wireless Controller', 'MICROSOFT', 59.99, 'Bluetooth · USB-C · Windows compatible'], ['DualSense Wireless Controller', 'SONY', 69.99, 'Haptic feedback · Adaptive triggers · USB-C'], ['F310 Wired Gamepad', 'LOGITECH', 24.99, 'Wired · XInput and DirectInput'], ['Pro 2 Bluetooth Controller', '8BITDO', 49.99, 'Bluetooth · Hall effect sticks · Multi-platform']],
  chairs: [['Secretlab TITAN Evo', 'SECRETLAB', 549.99, 'Ergonomic · Magnetic head pillow · Adjustable'], ['Iskur V2 X', 'RAZER', 299.99, 'Built-in lumbar support · Multi-layer cushion'], ['TC100 Relaxed Gaming Chair', 'CORSAIR', 249.99, 'Wide seat · Soft fabric · Reclining'], ['Ranger Lite Gaming Chair', 'FANTECH', 159.99, 'Adjustable arms · Reclining back · Head pillow']],
  networking: [['Archer AXE75 Wi-Fi 6E Router', 'TP-LINK', 179.99, 'Tri-band · 5400 Mbps · 2.5G port'], ['RT-AX86U Pro Router', 'ASUS', 279.99, 'Wi-Fi 6 · Gaming QoS · 2.5G WAN'], ['Deco X50 Mesh 2-pack', 'TP-LINK', 159.99, 'Wi-Fi 6 · Mesh coverage · App control'], ['USB-C 2.5G Ethernet Adapter', 'UGREEN', 29.99, '2.5Gbps · USB-C · Plug and play']],
  accessories: [['Stream Deck MK.2', 'ELGATO', 149.99, '15 customizable LCD keys · USB'], ['QuadCast S USB Microphone', 'HYPERX', 159.99, 'RGB · Four polar patterns · Anti-vibration mount'], ['USB-C 7-in-1 Hub', 'ANKER', 49.99, 'HDMI · USB-A · SD · 100W pass-through'], ['DisplayPort 1.4 Cable 2m', 'UGREEN', 14.99, '8K ready · VESA certified · Braided']]
};
const deptArt = { monitors: 'ssd', laptops: 'case', desktops: 'case', keyboards: 'ram', mice: 'cooler', headsets: 'cooler', audio: 'ssd', controllers: 'gpu', chairs: 'case', networking: 'board', accessories: 'psu' };
const productPhotoFiles = { 'gpu-5080': 'asus-rtx5080.jpg', 'gpu-rx7900': 'radeon-rx7900xtx.jpg', 'gpu-4090': 'msi-rtx4090-gamingx.jpg', 'gpu-7900gre': 'powercolor-rx7900gre.png', 'cpu-ryzen': 'ryzen-9950x.png', 'cpu-ryzen7': 'ryzen-7-9800x3d.jpg', 'cpu-ryzen5': 'ryzen-5-9600x.webp', 'ram-vengeance': 'corsair-vengeance-ddr5.jpg', 'ssd-990': 'samsung-990pro-2tb.png', 'monitors-1': 'asus-vg27aq.jpg' };
const categoryPhotoFiles = { gpu: 'gpu.png', cpu: 'cpu.png', ram: 'ram.png', motherboards: 'motherboard.png', storage: 'storage.png', cooling: 'cooling.png', cases: 'case.png', 'power-supplies': 'psu.png', monitors: 'monitor.jpg', systems: 'gaming-pc.jpg', accessories: 'accessories.jpg' };
const artMarkup = {
  gpu: '<div class="gpu-render"><div class="gpu-back"></div><div class="gpu-body"><div class="gpu-logo">NEXUS <b>RTX</b></div><div class="fan fan-a"><i></i></div><div class="fan fan-b"><i></i></div><div class="fan fan-c"><i></i></div><div class="gpu-edge"></div></div></div>',
  cpu: '<div class="cpu-chip"><span>CORE</span><b>i9</b><small>UNLOCKED</small></div>',
  ram: '<div class="ram-stick"><i></i><i></i><i></i><i></i></div>',
  board: '<div class="board-art"><span class="board-socket"></span><i></i><i></i><i></i><b>01</b></div>',
  ssd: '<div class="ssd-art"><b>NEXUS</b><span>NVMe<br>2TB</span><i></i></div>',
  cooler: '<div class="cooler"><div class="cooler-fan"><i></i></div><div class="cool-tube"></div></div>',
  case: '<div class="pc-case"><div class="case-glass"></div><div class="case-fan"></div><div class="case-light"></div></div>',
  psu: '<div class="psu-art"><div class="psu-grid">✳</div><b>850<br><small>WATTS</small></b></div>'
};
const subcategoryNames = { desktops: 'Prebuilt PCs', laptops: 'Laptops', keyboards: 'Keyboards', mice: 'Mice', headsets: 'Headsets', audio: 'Microphones & speakers', controllers: 'Game controllers', chairs: 'Gaming chairs', networking: 'Networking', accessories: 'Cables & extras' };
for (const [cat, rows] of Object.entries(departmentItems)) rows.forEach((row, i) => products.push({ id: `${cat}-${i + 1}`, cat, name: row[0], brand: row[1], price: row[2], rating: 4.5 + (i % 5) * .1, stock: i === 3 ? 'Low stock' : 'In stock', desc: row[3], badge: row[4], art: deptArt[cat] }));
const accessoryKeys = ['keyboards', 'mice', 'headsets', 'audio', 'controllers', 'chairs', 'networking', 'accessories'];
const systemRows = [...departmentItems.desktops, ...departmentItems.laptops];
departmentItems.systems = systemRows;
departmentItems.accessories = accessoryKeys.flatMap(key => departmentItems[key]);
for (const p of products) { if (p.cat === 'desktops' || p.cat === 'laptops') { p.subcategory = p.cat; p.cat = 'systems' } else if (accessoryKeys.includes(p.cat)) { p.subcategory = p.cat; p.cat = 'accessories' } }
categories.systems = { name: 'PCs & laptops', short: 'READY BUILDS / LAPTOPS', desc: 'Shop ready-to-play desktops and portable gaming laptops in one place.' };
for (const key of ['desktops', 'laptops', ...accessoryKeys.filter(key => key !== 'accessories')]) { delete categories[key]; delete departmentItems[key] }
categories.all = { name: 'Shop all', short: 'THE FULL NEXUS INDEX', desc: 'Browse every curated product across components, complete systems, monitors, and accessories.' };

/* --------------------------------------------------------------------------
   NEXUS storefront behaviour
   -------------------------------------------------------------------------- */

const storeKey = 'nexus-storefront-v1';
const usersKey = 'nexus-users-v1';
const reviewStorageKey = 'nexus-reviews-v1';
const salesStorageKey = 'nexus-sales-count-v1';
const builderKeys = ['gpu', 'cpu', 'ram', 'motherboards', 'storage', 'cooling', 'cases', 'power-supplies'];
const popularCategories = ['gpu', 'cpu', 'ram'];

const listing = document.getElementById('listing-page');
const homePage = document.getElementById('home-page');
const componentsPage = document.getElementById('components-page');
const cartCountElement = document.getElementById('cart-count');
const accountButton = document.getElementById('account-open');
const mainNav = document.querySelector('.main-nav');
const menuToggle = document.querySelector('.menu-toggle');
const searchModal = document.querySelector('.search-modal');
const searchInput = document.getElementById('search-input');
const searchSuggestions = document.getElementById('search-suggestions');
const themeToggle = document.getElementById('theme-toggle');

let activeCategory = 'gpu';
let activeFilter = 'All items';
let sortMode = 'featured';
let cartCount = 0;
let toastTimer = 0;
let mosaicCleanup = null;
let revealObserver = null;
let savedReviews = readReviews();

const compareSet = new Set();

let scrollLocks = 0;
let searchIsOpen = false;
let lastSearchFocus = null;
let lastOverlayFocus = null;

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[character]));
}

function productPhoto(p) {
  const file = productPhotoFiles[p.id] || categoryPhotoFiles[p.cat];
  return file
    ? `<img class="product-photo" src="assets/${file}" alt="${escapeHTML(p.name)}" loading="lazy" decoding="async">`
    : artMarkup[p.art] || '';
}

function lockScroll() {
  scrollLocks += 1;
  document.body.classList.add('no-scroll');
}

function unlockScroll() {
  scrollLocks = Math.max(0, scrollLocks - 1);
  if (!scrollLocks) document.body.classList.remove('no-scroll');
}

function removeOverlay(overlay, restoreFocus = false) {
  if (!overlay || !overlay.isConnected) return;
  overlay.remove();
  unlockScroll();
  if (restoreFocus && !document.querySelector('.detail-overlay')) {
    lastOverlayFocus?.focus?.();
    lastOverlayFocus = null;
  }
}

function removeAllOverlays(restoreFocus = false) {
  const overlays = [...document.querySelectorAll('.detail-overlay')];
  overlays.forEach((overlay, index) => {
    removeOverlay(overlay, restoreFocus && index === overlays.length - 1);
  });
}

function formatPrice(value) {
  return `$${Number(value).toFixed(2)}`;
}

function currentPage() {
  return location.pathname.split('/').pop() || 'index.html';
}

function isMobile() {
  return window.matchMedia('(max-width: 620px)').matches;
}

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function productById(id) {
  return products.find(product => product.id === id);
}

function normalizeCart(rawCart) {
  if (!Array.isArray(rawCart)) return [];
  const quantities = new Map();
  rawCart.forEach(row => {
    if (!row || typeof row.id !== 'string' || !productById(row.id)) return;
    const quantity = Math.max(1, Math.min(99, Math.floor(Number(row.qty) || 1)));
    quantities.set(row.id, Math.min(99, (quantities.get(row.id) || 0) + quantity));
  });
  return [...quantities].map(([id, qty]) => ({ id, qty }));
}

function readUsers() {
  try {
    const list = JSON.parse(localStorage.getItem(usersKey) || '[]');
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  try {
    localStorage.setItem(usersKey, JSON.stringify(users));
  } catch {
    /* Storage can be unavailable in private browsing. */
  }
}

async function hashPassword(password) {
  if (!window.crypto?.subtle) return btoa(encodeURIComponent(password));
  const bytes = new TextEncoder().encode(password);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2, '0')).join('');
}

function readStore() {
  try {
    const stored = JSON.parse(localStorage.getItem(storeKey) || 'null');
    return {
      cart: normalizeCart(stored?.cart),
      user: stored?.user && typeof stored.user.email === 'string' && stored.user.email.trim()
        ? {
          name: typeof stored.user.name === 'string' ? stored.user.name.trim() : '',
          email: stored.user.email.trim()
        }
        : null
    };
  } catch {
    return { cart: [], user: null };
  }
}

let storeState = readStore();

function saveStore() {
  try {
    localStorage.setItem(storeKey, JSON.stringify(storeState));
  } catch {
    /* Storage can be unavailable in private or file-based browsing. */
  }
}

function updateCartCount() {
  cartCount = storeState.cart.reduce((total, row) => total + row.qty, 0);
  if (cartCountElement) cartCountElement.textContent = String(cartCount);
}

function readReviews() {
  try {
    const stored = JSON.parse(localStorage.getItem(reviewStorageKey) || '[]');
    if (!Array.isArray(stored)) return [];
    return stored
      .filter(review => review && typeof review.name === 'string' && typeof review.message === 'string')
      .map(review => {
        const rating = Math.round(Number(review.rating));
        return {
          name: review.name.trim().slice(0, 48),
          message: review.message.trim().slice(0, 600),
          rating: rating >= 1 && rating <= 5 ? rating : 5,
          date: typeof review.date === 'string' ? review.date : new Date().toLocaleDateString()
        };
      })
      .filter(review => review.name && review.message)
      .slice(0, 30);
  } catch {
    return [];
  }
}

function saveReviews() {
  try {
    localStorage.setItem(reviewStorageKey, JSON.stringify(savedReviews));
  } catch {
    /* The review still renders for this session if storage is unavailable. */
  }
}

function renderSavedReviews() {
  const list = document.getElementById('review-list');
  const count = document.getElementById('review-count');
  if (!list) return;

  list.textContent = '';
  if (count) count.textContent = `${savedReviews.length} REVIEW${savedReviews.length === 1 ? '' : 'S'}`;

  if (!savedReviews.length) {
    const empty = document.createElement('p');
    empty.className = 'review-empty';
    empty.textContent = 'No reviews yet. Be the first to leave feedback.';
    list.appendChild(empty);
    return;
  }

  savedReviews.forEach(review => {
    const article = document.createElement('article');
    const top = document.createElement('div');
    const name = document.createElement('strong');
    const stars = document.createElement('span');
    const message = document.createElement('p');
    const date = document.createElement('small');

    article.className = 'review-item';
    top.className = 'review-item-top';
    name.textContent = review.name;
    stars.className = 'review-stars';
    stars.textContent = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
    message.textContent = review.message;
    date.textContent = review.date;
    top.append(name, stars);
    article.append(top, message, date);
    list.appendChild(article);
  });
}

function handleReviewSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const name = String(data.get('name') || '').trim();
  const message = String(data.get('message') || '').trim();
  const rating = Number(data.get('rating'));
  const status = document.getElementById('review-status');

  if (!name || !message || !Number.isInteger(rating) || rating < 1 || rating > 5) {
    if (status) status.textContent = 'Please add your name, a rating, and your feedback.';
    return;
  }

  savedReviews.unshift({
    name: name.slice(0, 48),
    message: message.slice(0, 600),
    rating,
    date: new Date().toLocaleDateString()
  });
  savedReviews = savedReviews.slice(0, 30);
  saveReviews();
  renderSavedReviews();
  form.reset();
  if (status) status.textContent = 'Thanks for sharing your feedback.';
  toast('Your review was added.');
}

function toast(message) {
  const element = document.querySelector('.toast');
  if (!element) return;
  element.textContent = message;
  element.classList.add('show');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => element.classList.remove('show'), 1900);
}

function setMenu(open) {
  if (!mainNav || !menuToggle) return;
  mainNav.classList.toggle('open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

function applyTheme(theme, persist = true) {
  const selected = theme === 'light' ? 'light' : 'dark';
  const isLight = selected === 'light';
  document.documentElement.dataset.theme = selected;

  if (themeToggle) {
    themeToggle.setAttribute('aria-pressed', String(isLight));
    themeToggle.setAttribute('aria-label', `Switch to ${isLight ? 'dark' : 'light'} mode`);
    themeToggle.title = `Switch to ${isLight ? 'dark' : 'light'} mode`;
    themeToggle.innerHTML = `<span aria-hidden="true">${isLight ? '☾' : '☼'}</span><span class="theme-label">${isLight ? 'Dark' : 'Light'}</span>`;
  }

  if (persist) {
    try {
      localStorage.setItem('nexus-theme', selected);
    } catch {
      /* Theme still applies for this page view. */
    }
  }

  const themeColor = document.querySelector('meta[name="theme-color"]');
  if (themeColor) themeColor.setAttribute('content', isLight ? '#C2CCD6' : '#090e19');
}

function setActiveNav(name) {
  document.querySelectorAll('.main-nav a').forEach(link => {
    const active = link.dataset.route === name;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}

function goToCategory(key) {
  if (!categories[key]) return;
  closeSearch();
  setMenu(false);

  if (currentPage() === 'shop.html') {
    if (location.hash === `#category/${key}`) renderListing(key);
    else location.hash = `category/${key}`;
  } else {
    location.href = `shop.html#category/${key}`;
  }
}

function route() {
  closeSearch();
  setMenu(false);

  const page = currentPage();
  const hash = location.hash || '#home';

  if (page === 'shop.html' || hash.startsWith('#category/')) {
    if (!hash.startsWith('#category/')) {
      location.hash = 'category/all';
      return;
    }

    const key = hash.slice('#category/'.length) || 'all';
    if (!categories[key]) {
      location.hash = 'category/all';
      return;
    }

    renderListing(key);
    return;
  }

  listing?.classList.add('hidden');

  const onComponents = page === 'components.html';
  const onReviews = page === 'reviews.html';
  const onAbout = page === 'about.html';
  const onContact = page === 'contact.html';

  homePage?.classList.toggle('hidden', onComponents);
  componentsPage?.classList.toggle('hidden', !onComponents);

  setActiveNav(onComponents ? 'components' : onReviews ? 'reviews' : onAbout ? 'about' : onContact ? 'contact' : 'home');

  observeReveals();
}

function observeReveals() {
  const elements = [...document.querySelectorAll('.reveal:not(.visible)')];
  if (!('IntersectionObserver' in window)) {
    elements.forEach(element => element.classList.add('visible'));
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const element = entry.target;

        if (element.matches('.category-card')) {
          const cards = [...document.querySelectorAll('.component-grid .category-card')];
          const index = cards.indexOf(element);
          const delay = (Math.max(0, index) % 4) * 150;
          element.style.setProperty('--tile-delay', `${delay}ms`);
          element.style.transitionDelay = `${delay}ms`;
        } else if (element.parentElement) {
          const siblings = [...element.parentElement.querySelectorAll(':scope > .reveal')];
          element.style.transitionDelay = `${Math.max(0, siblings.indexOf(element)) * 90}ms`;
        }

        element.classList.add('visible');
        revealObserver.unobserve(element);
      });
    }, { threshold: 0.16, rootMargin: '0px 0px -70px 0px' });
  }

  elements.forEach(element => revealObserver.observe(element));
}

function initCategoryMosaic() {
  const story = document.getElementById('category-mosaic');
  if (!story) {
    if (mosaicCleanup) mosaicCleanup();
    mosaicCleanup = null;
    return;
  }

  if (mosaicCleanup) mosaicCleanup();
  mosaicCleanup = null;

  const stage = story.querySelector('.mosaic-stage');
  const grid = story.querySelector('.component-grid');
  if (!stage || !grid) return;

  const cards = [...grid.querySelectorAll('.category-card')];
  const smallScreen = window.matchMedia('(max-width: 700px)').matches;
  const reducedMotion = prefersReducedMotion();
  let frame = 0;
  let currentProgress = 0;
  let targetProgress = 0;
  let lastTime = 0;

  story.classList.remove('is-static', 'is-scroll-driven');
  cards.forEach(card => {
    card.style.cssText = '';
    card.inert = false;
    card.classList.remove('visible');
  });

  if (smallScreen || reducedMotion) {
    story.classList.add('is-static');
    cards.forEach(card => {
      ['transform', 'opacity', 'clip-path', 'pointer-events', 'z-index'].forEach(property => {
        card.style.removeProperty(property);
      });
      card.classList.add('reveal');
    });
    observeReveals();

    function handleStaticResize() {
      if (window.matchMedia('(max-width: 700px)').matches !== smallScreen || prefersReducedMotion() !== reducedMotion) initCategoryMosaic();
    }

    window.addEventListener('resize', handleStaticResize, { passive: true });
    mosaicCleanup = () => window.removeEventListener('resize', handleStaticResize);
    return;
  }

  story.classList.add('is-scroll-driven');
  cards.forEach(card => card.classList.remove('reveal', 'visible'));

  const clamp = (value, min = 0, max = 1) => Math.max(min, Math.min(max, value));
  const smooth = value => value * value * (3 - 2 * value);
  const flow = ['cpu', 'gpu', 'ram', 'motherboards', 'storage', 'cooling', 'cases', 'power-supplies', 'monitors', 'systems', 'accessories'];

  function revealChild(card, selector, isLead, local, begin, duration, offset) {
    const child = card.querySelector(selector);
    if (!child) return;
    const amount = isLead ? 1 : clamp((local - begin) / duration);
    child.style.opacity = amount;
    child.style.transform = `translate3d(0,${(1 - amount) * offset}px,0) scale(${0.9 + 0.1 * amount})`;
  }

  function readProgress() {
    const rect = story.getBoundingClientRect();
    const distance = Math.max(1, story.offsetHeight - window.innerHeight);
    targetProgress = clamp(-rect.top / (distance * 0.9));
  }

  function paint(time) {
    frame = 0;
    if (!story.isConnected || story.classList.contains('is-static')) return;

    const delta = lastTime ? Math.min(50, time - lastTime) : 16;
    lastTime = time;
    currentProgress += (targetProgress - currentProgress) * (1 - Math.exp(-delta / 90));
    if (Math.abs(targetProgress - currentProgress) < 0.0005) currentProgress = targetProgress;

    const progress = currentProgress;
    const stageRect = stage.getBoundingClientRect();
    const gridRect = grid.getBoundingClientRect();
    const centerX = stageRect.width / 2;
    const centerY = stageRect.height / 2;

    for (const card of cards) {
      const category = card.dataset.category;
      const order = flow.indexOf(category);
      const finalX = gridRect.left - stageRect.left + card.offsetLeft;
      const finalY = gridRect.top - stageRect.top + card.offsetTop;
      const finalWidth = card.offsetWidth;
      const finalHeight = card.offsetHeight;
      const isLead = category === 'cpu';
      const startAt = isLead ? 0 : 0.04 + Math.max(0, order - 1) * 0.085;
      const local = smooth(clamp((progress - startAt) / (1 - startAt)));
      const startWidth = isLead ? Math.min(stageRect.width * 0.74, 980) : Math.max(44, finalWidth * 0.24);
      const startHeight = isLead ? Math.min(stageRect.height * 0.66, 620) : Math.max(36, finalHeight * 0.24);
      const uniformScale = Math.min(startWidth / Math.max(1, finalWidth), startHeight / Math.max(1, finalHeight));
      const scale = uniformScale + (1 - uniformScale) * local;
      const offsetX = centerX - (finalX + finalWidth / 2);
      const offsetY = centerY - (finalY + finalHeight / 2);

      card.style.transform = `translate3d(${offsetX * (1 - local)}px,${offsetY * (1 - local)}px,0) scale(${scale})`;
      card.style.opacity = isLead ? 1 : local;
      card.style.clipPath = isLead
        ? `inset(${Math.max(0, (1 - local) * 2)}% round 2px)`
        : `inset(${(1 - local) * 45}% round 3px)`;
      card.style.zIndex = String(isLead && progress < 0.52 ? 20 : 10 + order);
      card.style.pointerEvents = isLead || local > 0.94 ? 'auto' : 'none';
      card.inert = !isLead && local < 0.08;

      revealChild(card, '.card-top', isLead, local, 0.05, 0.25, 16);
      revealChild(card, '.category-art', isLead, local, 0.18, 0.3, 28);
      revealChild(card, '.card-copy', isLead, local, 0.32, 0.32, 32);
    }

    if (currentProgress !== targetProgress) frame = requestAnimationFrame(paint);
  }

  function requestPaint() {
    readProgress();
    if (!frame) frame = requestAnimationFrame(paint);
  }

  function handleScrollResize() {
    if (window.matchMedia('(max-width: 700px)').matches !== smallScreen || prefersReducedMotion() !== reducedMotion) {
      initCategoryMosaic();
      return;
    }
    requestPaint();
  }

  window.addEventListener('scroll', requestPaint, { passive: true });
  window.addEventListener('resize', handleScrollResize, { passive: true });
  mosaicCleanup = () => {
    window.removeEventListener('scroll', requestPaint);
    window.removeEventListener('resize', handleScrollResize);
    cancelAnimationFrame(frame);
  };

  readProgress();
  currentProgress = targetProgress;
  frame = requestAnimationFrame(paint);
}

function renderListing(key, options = {}) {
  const category = categories[key];
  if (!category || !listing) return;

  activeCategory = key;
  activeFilter = 'All items';
  sortMode = 'featured';

  const items = key === 'all' ? products.slice() : products.filter(product => product.cat === key);
  const maxPrice = Math.max(50, Math.ceil(Math.max(0, ...items.map(product => product.price))));
  const panelOpen = !isMobile();
  const types = [...new Set(items.map(product => product.subcategory).filter(Boolean))];
  const departments = [...new Set(items.map(product => product.cat))];
  const brands = [...new Set(items.map(product => product.brand))].sort((a, b) => a.localeCompare(b));

  const refineCheckbox = (type, value, label) =>
    `<label><input type="checkbox" data-refine="${type}" value="${escapeHTML(value)}"> ${label}</label>`;

  const filterGroup = (title, content) =>
    `<div class="filter-group"><h4>${title}</h4>${content}</div>`;

  const availabilityGroup = filterGroup('Availability',
    '<label><input type="checkbox" data-refine="stock" value="In stock"> In stock</label>' +
    '<label><input type="checkbox" data-refine="stock" value="Low stock"> Low stock</label>'
  );

  const priceGroup = `<div class="filter-group price-filter">
    <h4>Price range</h4>
    <div class="price-field-row">
      <label>Min <span>$</span><input type="number" inputmode="decimal" min="0" max="${maxPrice}" step="1" value="0" data-price-input="min" data-ceiling="${maxPrice}" aria-label="Minimum price"></label>
      <label>Max <span>$</span><input type="number" inputmode="decimal" min="0" max="${maxPrice}" step="1" value="${maxPrice}" data-price-input="max" data-ceiling="${maxPrice}" aria-label="Maximum price"></label>
    </div>
    <label class="price-range-label">Minimum <output data-price-output="min">$0</output></label>
    <input class="price-range" type="range" min="0" max="${maxPrice}" value="0" data-price-range="min" data-ceiling="${maxPrice}" aria-label="Minimum price slider">
    <label class="price-range-label">Maximum <output data-price-output="max">$${maxPrice.toLocaleString()}</output></label>
    <input class="price-range" type="range" min="0" max="${maxPrice}" value="${maxPrice}" data-price-range="max" data-ceiling="${maxPrice}" aria-label="Maximum price slider">
  </div>`;

  const ratingGroup = filterGroup('Rating',
    '<label><input type="checkbox" data-refine="rating" value="4.5"> ★ 4.5 &amp; up</label>'
  );

  const departmentGroup = key === 'all'
    ? filterGroup('Department', departments.map(department =>
      refineCheckbox('category', department, escapeHTML(categories[department].name))
    ).join(''))
    : '';

  const typeGroup = types.length
    ? filterGroup('Shop by type', types.map(type =>
      refineCheckbox('subcategory', type, escapeHTML(subcategoryNames[type] || type))
    ).join(''))
    : '';

  const brandGroup = filterGroup('Brand', brands.map(brand =>
    refineCheckbox('brand', brand, escapeHTML(brand))
  ).join(''));

  const filterPanel = `<aside class="filter-panel${panelOpen ? ' open' : ''}">
    <button class="filter-toggle" type="button" aria-expanded="${panelOpen}" aria-controls="category-filters">
      <span>FILTERS &amp; REFINE</span><b aria-hidden="true">${panelOpen ? '−' : '+'}</b>
    </button>
    <div id="category-filters">
      ${availabilityGroup}
      ${priceGroup}
      ${ratingGroup}
      ${departmentGroup}
      ${typeGroup}
      ${brandGroup}
    </div>
  </aside>`;

  const breadcrumb = key === 'all'
    ? '<a href="index.html">HOME</a> / SHOP ALL'
    : `<a href="index.html">HOME</a> / <a href="shop.html#category/all">SHOP ALL</a> / ${escapeHTML(category.name.toUpperCase())}`;

  listing.innerHTML = `<div class="listing-top">
    <div class="breadcrumbs">${breadcrumb}</div>
    <div class="listing-title-row">
      <div>
        <span class="eyebrow">${escapeHTML(category.short)}</span>
        <h1>${escapeHTML(category.name)}<span class="accent-dot">.</span></h1>
        <p>${escapeHTML(category.desc)}</p>
      </div>
      <span class="listing-count" aria-live="polite">${items.length} PRODUCTS</span>
    </div>
    <div class="listing-controls">
      <div class="filter-buttons">
        <button class="filter-chip active" type="button" data-stock="All items">All items</button>
        <button class="filter-chip" type="button" data-stock="In stock">In stock</button>
        <button class="filter-chip" type="button" data-stock="Top picks">Top picks</button>
        <button class="filter-chip" type="button" data-stock="Under $500">Under $500</button>
        <button class="clear-filters" id="clear-filters" type="button">Clear filters</button>
      </div>
      <label class="sort-control">SORT BY
        <select id="sort-select">
          <option value="featured">Featured</option>
          <option value="price-low">Price: low to high</option>
          <option value="price-high">Price: high to low</option>
          <option value="rating">Top rated</option>
        </select>
      </label>
    </div>
  </div>
  <div class="product-layout">
    ${filterPanel}
    <div class="product-grid" id="product-grid"></div>
  </div>`;

  homePage?.classList.add('hidden');
  componentsPage?.classList.add('hidden');
  listing.classList.remove('hidden');
  setActiveNav('shop');
  renderProducts();

  if (options.scroll !== false) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  observeReveals();
}

function renderProducts() {
  const grid = document.getElementById('product-grid');
  if (!grid) return;

  let items = activeCategory === 'all'
    ? products.slice()
    : products.filter(product => product.cat === activeCategory);

  if (activeFilter === 'In stock') items = items.filter(product => product.stock === 'In stock');
  if (activeFilter === 'Top picks') items = items.filter(product => product.badge);
  if (activeFilter === 'Under $500') items = items.filter(product => product.price < 500);

  const checked = [...listing.querySelectorAll('[data-refine]:checked')];
  const stocks = checked.filter(input => input.dataset.refine === 'stock').map(input => input.value);
  const categoriesFilter = checked.filter(input => input.dataset.refine === 'category').map(input => input.value);
  const types = checked.filter(input => input.dataset.refine === 'subcategory').map(input => input.value);
  const brands = checked.filter(input => input.dataset.refine === 'brand').map(input => input.value);
  const ratings = checked
    .filter(input => input.dataset.refine === 'rating')
    .map(input => Number(input.value))
    .filter(Number.isFinite);

  if (stocks.length) items = items.filter(product => stocks.includes(product.stock));
  if (categoriesFilter.length) items = items.filter(product => categoriesFilter.includes(product.cat));
  if (types.length) items = items.filter(product => types.includes(product.subcategory || product.cat));
  if (brands.length) items = items.filter(product => brands.includes(product.brand));
  if (ratings.length) items = items.filter(product => ratings.every(rating => product.rating >= rating));

  const minRange = listing.querySelector('[data-price-range="min"]');
  const maxRange = listing.querySelector('[data-price-range="max"]');
  const minPrice = Number(minRange?.value || 0);
  const maxPrice = maxRange ? Number(maxRange.value) : Infinity;
  items = items.filter(product => product.price >= minPrice && product.price <= maxPrice);

  if (sortMode === 'price-low') items.sort((a, b) => a.price - b.price);
  if (sortMode === 'price-high') items.sort((a, b) => b.price - a.price);
  if (sortMode === 'rating') items.sort((a, b) => b.rating - a.rating);

  const count = listing.querySelector('.listing-count');
  if (count) count.textContent = `${items.length} PRODUCTS SHOWN`;

  grid.innerHTML = items.length
    ? items.map((product, index) => `<article class="product-card" style="--card-index:${index}" data-detail="${escapeHTML(product.id)}" tabindex="0" role="button" aria-label="View ${escapeHTML(product.name)}">
        <div class="product-visual">
          ${productPhoto(product)}
          ${product.badge ? `<span class="product-badge">${escapeHTML(product.badge)}</span>` : ''}
        </div>
        <div class="product-details">
          <span class="mono">${escapeHTML(product.brand)} · ★ ${escapeHTML(product.rating)} · ${escapeHTML(product.stock)}</span>
          <h3>${escapeHTML(product.name)}</h3>
          <p class="product-desc">${escapeHTML(product.desc)}</p>
          <div class="product-buy">
            <span class="product-price">${formatPrice(product.price)}</span>
            <button class="compare-button" type="button" data-compare="${escapeHTML(product.id)}" aria-label="Compare ${escapeHTML(product.name)}">Compare</button>
            <button class="add-button" type="button" data-add="${escapeHTML(product.id)}">Add +</button>
          </div>
        </div>
      </article>`).join('')
    : '<div class="listing-empty">No products match these filters. Try adjusting your selection.</div>';

  syncCompareButtons();
}

function syncPriceFilter(target) {
  const group = target.closest('.price-filter');
  if (!group) return;

  const bound = target.dataset.priceRange || target.dataset.priceInput;
  const range = group.querySelector(`[data-price-range="${bound}"]`);
  const field = group.querySelector(`[data-price-input="${bound}"]`);
  const output = group.querySelector(`[data-price-output="${bound}"]`);
  if (!range || !field) return;

  const other = bound === 'min' ? 'max' : 'min';
  const otherRange = group.querySelector(`[data-price-range="${other}"]`);
  const ceiling = Number(range.max) || 0;
  let value = Number(target.value);

  if (!Number.isFinite(value)) value = bound === 'min' ? 0 : ceiling;
  value = Math.max(0, Math.min(ceiling, value));

  if (bound === 'min') {
    const next = Math.min(value, Number(otherRange?.value ?? ceiling));
    range.value = String(next);
    field.value = String(next);
  } else {
    const next = Math.max(value, Number(otherRange?.value ?? 0));
    range.value = String(next);
    field.value = String(next);
  }

  if (output) output.textContent = `$${Number(range.value).toLocaleString()}`;
  const otherOutput = group.querySelector(`[data-price-output="${other}"]`);
  if (otherOutput && otherRange) otherOutput.textContent = `$${Number(otherRange.value).toLocaleString()}`;

  renderProducts();
}

function matchesProduct(product, query) {
  return [
    product.name,
    product.brand,
    product.desc,
    categories[product.cat]?.name,
    subcategoryNames[product.subcategory] || ''
  ].filter(Boolean).join(' ').toLowerCase().includes(query);
}

function renderSearchSuggestions(query) {
  if (!searchSuggestions) return;

  const value = String(query || '').toLowerCase().trim();
  const categoryKeys = value
    ? Object.keys(categories).filter(key =>
      categories[key].name.toLowerCase().includes(value) ||
      categories[key].short.toLowerCase().includes(value)
    )
    : popularCategories;

  const matches = value.length > 1
    ? products.filter(product => matchesProduct(product, value)).slice(0, 8)
    : [];

  const categorySection = categoryKeys.length
    ? `<section class="search-result-group">
        <span class="mono">${value ? 'CATEGORIES' : 'POPULAR CATEGORIES'}</span>
        <div class="search-category-list">${categoryKeys.map(key =>
      `<button type="button" data-cat="${escapeHTML(key)}">${escapeHTML(categories[key].name)}</button>`
    ).join('')}</div>
      </section>`
    : '';

  const productSection = matches.length
    ? `<section class="search-result-group">
        <span class="mono">PRODUCTS · ${matches.length}${matches.length === 8 ? '+' : ''}</span>
        <div class="search-product-list">${matches.map(product =>
      `<button type="button" class="search-product-result" data-search-product="${escapeHTML(product.id)}">
            <span><strong>${escapeHTML(product.name)}</strong><small>${escapeHTML(product.brand)} · ${escapeHTML(categories[product.cat].name)}</small></span>
            <b>${formatPrice(product.price)}</b>
          </button>`
    ).join('')}</div>
      </section>`
    : '';

  searchSuggestions.innerHTML = categorySection + productSection || '<span class="mono">NO MATCHES</span>';
}

function openSearch() {
  if (!searchModal) return;
  setMenu(false);
  if (!searchIsOpen) {
    searchIsOpen = true;
    lastSearchFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    lockScroll();
  }
  searchModal.inert = false;
  searchModal.classList.add('open');
  searchModal.setAttribute('aria-hidden', 'false');
  document.querySelectorAll('.search-open').forEach(button => button.setAttribute('aria-expanded', 'true'));
  if (searchInput) {
    searchInput.value = '';
    delete searchInput.dataset.result;
  }
  renderSearchSuggestions('');
  window.setTimeout(() => searchInput?.focus(), 50);
}

function closeSearch() {
  if (!searchModal) return;
  const wasOpen = searchIsOpen || searchModal.classList.contains('open');
  searchModal.classList.remove('open');
  searchModal.setAttribute('aria-hidden', 'true');
  searchModal.inert = true;
  document.querySelectorAll('.search-open').forEach(button => button.setAttribute('aria-expanded', 'false'));
  if (!wasOpen) return;
  searchIsOpen = false;
  unlockScroll();
  lastSearchFocus?.focus?.();
  lastSearchFocus = null;
}

function addToCart(id, options = {}) {
  const product = productById(id);
  if (!product) return;

  const line = storeState.cart.find(row => row.id === id);
  if (line) line.qty = Math.min(99, line.qty + 1);
  else storeState.cart.push({ id, qty: 1 });

  saveStore();
  updateCartCount();
  if (!options.silent) toast(`${product.name} added to your bag.`);
}

function detailModal(id) {
  const product = productById(id);
  if (!product) return;

  if (!document.querySelector('.detail-overlay')) {
    lastOverlayFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  }
  removeAllOverlays();

  const overlay = document.createElement('div');
  overlay.className = 'detail-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-labelledby', 'detail-title');
  overlay.innerHTML = `<div class="detail-modal">
    <button class="modal-close" type="button" aria-label="Close"><span aria-hidden="true">×</span></button>
    <div class="detail-art product-visual">${productPhoto(product)}</div>
    <div class="detail-copy">
      <span class="eyebrow">${escapeHTML(product.brand)} / ${escapeHTML(categories[product.cat]?.short || '')}</span>
      <h2 id="detail-title">${escapeHTML(product.name)}</h2>
      <p class="detail-rating">★ ${escapeHTML(product.rating)} · ${escapeHTML(product.stock)}</p>
      <p>${escapeHTML(product.desc)}. Carefully selected to bring more out of your next build.</p>
      <div class="detail-specs"><span>CURATED QUALITY</span><span>COMPATIBILITY CHECK</span><span>2 YEAR COVER</span></div>
      <div class="detail-purchase">
        <b>${formatPrice(product.price)}</b>
        <button class="button button-primary" type="button" data-add="${escapeHTML(product.id)}">Add to bag <span aria-hidden="true">＋</span></button>
      </div>
    </div>
  </div>`;

  document.body.appendChild(overlay);
  lockScroll();
  requestAnimationFrame(() => overlay.classList.add('open'));

  const close = () => removeOverlay(overlay, true);

  overlay.addEventListener('click', event => {
    if (event.target === overlay || event.target.closest('.modal-close')) {
      close();
      return;
    }

    const add = event.target.closest('[data-add]');
    if (add) {
      event.preventDefault();
      event.stopPropagation();
      addToCart(add.dataset.add);
      close();
    }
  });

  overlay.querySelector('.modal-close')?.focus();
}

function showDialog(title, body) {
  if (!document.querySelector('.detail-overlay')) {
    lastOverlayFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  }
  removeAllOverlays();

  const overlay = document.createElement('div');
  overlay.className = 'detail-overlay shop-dialog open';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-labelledby', 'dialog-title');
  overlay.innerHTML = `<section class="detail-modal shop-modal">
    <button class="modal-close" type="button" aria-label="Close"><span aria-hidden="true">×</span></button>
    <div class="eyebrow">NEXUS / YOUR STORE</div>
    <h2 id="dialog-title">${escapeHTML(title)}</h2>
    ${body}
  </section>`;

  document.body.appendChild(overlay);
  lockScroll();
  const close = () => removeOverlay(overlay, true);
  overlay.addEventListener('click', event => {
    if (event.target === overlay || event.target.closest('.modal-close')) close();
  });
  overlay.querySelector('.modal-close')?.focus();
  return overlay;
}

function openAccount() {
  if (storeState.user) {
    const display = storeState.user.name
      ? `${escapeHTML(storeState.user.name)} (${escapeHTML(storeState.user.email)})`
      : escapeHTML(storeState.user.email);
    showDialog('Welcome back.', `<p>Signed in as <strong>${display}</strong></p>
      <button class="button button-outline" type="button" data-signout>Sign out</button>`);
    return;
  }

  const dialog = showDialog('Your account.', `<div class="account-tabs">
      <button class="active" type="button" data-mode="login">Sign in</button>
      <button type="button" data-mode="register">Create account</button>
    </div>
    <form id="account-form" novalidate>
      <label id="account-name-field" class="hidden">Name<input type="text" name="name" maxlength="60" autocomplete="name"></label>
      <label>Email<input type="email" name="email" maxlength="120" autocomplete="email" required></label>
      <label>Password
        <span class="password-field">
          <input type="password" name="password" minlength="6" autocomplete="current-password" required>
          <button class="password-toggle" type="button" data-toggle-password aria-label="Show password" aria-pressed="false">Show</button>
        </span>
      </label>
      <p class="field-error" id="account-error" role="alert"></p>
      <button class="button button-primary" type="submit">Sign in <span aria-hidden="true">↗</span></button>
    </form>`);

  let mode = 'login';
  const form = dialog.querySelector('#account-form');
  const nameField = dialog.querySelector('#account-name-field');
  const nameInput = form?.elements.name;
  const pwInput = form?.elements.password;
  const pwToggle = dialog.querySelector('[data-toggle-password]');
  const errorEl = dialog.querySelector('#account-error');

  form?.addEventListener('input', () => {
    if (errorEl) errorEl.innerHTML = '';
  });

  function setPasswordVisible(visible) {
    if (!pwInput || !pwToggle) return;
    pwInput.type = visible ? 'text' : 'password';
    pwToggle.textContent = visible ? 'Hide' : 'Show';
    pwToggle.setAttribute('aria-label', visible ? 'Hide password' : 'Show password');
    pwToggle.setAttribute('aria-pressed', String(visible));
  }

  dialog.addEventListener('click', event => {
    if (event.target.closest('[data-toggle-password]')) {
      setPasswordVisible(pwInput?.type === 'password');
      pwInput?.focus();
      return;
    }

    const button = event.target.closest('[data-mode]');
    if (!button) return;
    mode = button.dataset.mode;
    const isRegister = mode === 'register';

    dialog.querySelectorAll('[data-mode]').forEach(tab => tab.classList.toggle('active', tab === button));
    nameField?.classList.toggle('hidden', !isRegister);
    if (nameInput) nameInput.required = isRegister;
    if (errorEl) errorEl.textContent = '';
    setPasswordVisible(false);

    const submit = form?.querySelector('button[type="submit"]');
    if (submit) {
      submit.innerHTML = `${isRegister ? 'Create account' : 'Sign in'} <span aria-hidden="true">↗</span>`;
    }
    if (pwInput) {
      pwInput.autocomplete = isRegister ? 'new-password' : 'current-password';
    }
  });

  form?.addEventListener('submit', async event => {
    event.preventDefault();
    if (errorEl) errorEl.innerHTML = '';

    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim().toLowerCase();
    const password = String(data.get('password') || '');
    const users = readUsers();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);

    if (mode === 'register' && name.length < 2) {
      if (errorEl) errorEl.innerHTML = '<strong>Name required.</strong> Enter a name with at least 2 characters.';
      nameInput?.focus();
      return;
    }
    if (!validEmail || email.length > 120) {
      if (errorEl) errorEl.innerHTML = '<strong>Check your email.</strong> Enter a valid email address (up to 120 characters).';
      form.elements.email?.focus();
      return;
    }
    if (password.length < 6) {
      if (errorEl) errorEl.innerHTML = '<strong>Password too short.</strong> Use at least 6 characters.';
      pwInput?.focus();
      return;
    }
    if (password.length > 128) {
      if (errorEl) errorEl.innerHTML = '<strong>Password too long.</strong> Use no more than 128 characters.';
      pwInput?.focus();
      return;
    }

    if (mode === 'register') {
      if (users.some(u => u.email === email)) {
        if (errorEl) errorEl.innerHTML = '<strong>Account already exists.</strong> Sign in with this email instead.';
        return;
      }
      const passwordHash = await hashPassword(password);
      const newUser = { name: name.slice(0, 60), email: email.slice(0, 120), passwordHash };
      users.push(newUser);
      saveUsers(users);
      storeState.user = { name: newUser.name, email: newUser.email };
    } else {
      const existing = users.find(u => u.email === email);
      if (!existing) {
        if (errorEl) errorEl.innerHTML = '<strong>Account not found.</strong> There is no account with this email. Check the address or create an account.';
        return;
      }
      const passwordHash = await hashPassword(password);
      if (existing.passwordHash !== passwordHash) {
        if (errorEl) errorEl.innerHTML = '<strong>Incorrect password.</strong> That password does not match this account. Try again.';
        return;
      }
      storeState.user = { name: existing.name || '', email: existing.email };
    }

    saveStore();
    if (accountButton) accountButton.textContent = storeState.user.name || 'Account';
    removeOverlay(dialog, true);
    toast(mode === 'login' ? 'You are signed in.' : 'Account created.');
  });
}

function openCart() {
  const rows = storeState.cart.map(row => {
    const product = productById(row.id);
    if (!product) return '';
    return `<div class="cart-line">
      <span>${escapeHTML(product.name)}<small>Qty ${row.qty}</small></span>
      <b>${formatPrice(product.price * row.qty)}</b>
      <button type="button" data-remove="${escapeHTML(product.id)}" aria-label="Remove ${escapeHTML(product.name)}"><span aria-hidden="true">×</span></button>
    </div>`;
  }).join('');

  const total = storeState.cart.reduce((sum, row) => {
    const product = productById(row.id);
    return sum + (product ? product.price * row.qty : 0);
  }, 0);

  const dialog = showDialog('Your bag.', rows
    ? `<div class="cart-lines">${rows}</div>
      <div class="cart-total"><span>Subtotal</span><b>${formatPrice(total)}</b></div>
      <p class="mono">Shipping and taxes are calculated at checkout.</p>
      <button class="button button-primary" type="button" data-checkout>Place demo order <span aria-hidden="true">↗</span></button>`
    : `<p>Your bag is empty. Explore components to add parts.</p>
      <a class="button button-outline" href="components.html">Browse components <span aria-hidden="true">↗</span></a>`
  );

  dialog.addEventListener('click', event => {
    const remove = event.target.closest('[data-remove]');
    if (remove) {
      storeState.cart = storeState.cart.filter(row => row.id !== remove.dataset.remove);
      saveStore();
      updateCartCount();
      openCart();
      return;
    }

    if (event.target.closest('[data-checkout]')) {
      if (!storeState.user) {
        removeOverlay(dialog);
        openAccount();
        toast('Sign in to place your order.');
        return;
      }

      storeState.cart = [];
      saveStore();
      updateCartCount();
      removeOverlay(dialog);
      showDialog('Order received.', '<p>Your demo order has been recorded. A real store needs a secure checkout and payment provider.</p>');
    }
  });
}

function openBuilder() {
  const options = builderKeys.map(key => {
    const category = categories[key];
    if (!category) return '';
    const choices = products
      .filter(product => product.cat === key)
      .map(product => `<option value="${escapeHTML(product.id)}">${escapeHTML(product.name)} — ${formatPrice(product.price)}</option>`)
      .join('');
    return `<label>${escapeHTML(category.name)}<select name="${escapeHTML(key)}">
      <option value="">Choose ${escapeHTML(category.name.toLowerCase())}</option>${choices}
    </select></label>`;
  }).join('');

  const dialog = showDialog('Build your PC.', `<p>Choose compatible parts. The estimate updates as you go.</p>
    <form id="build-form" class="builder-form">
      ${options}
      <div class="builder-total">Estimated total <b id="build-total">$0.00</b></div>
      <button class="button button-primary" type="submit">Add build to bag <span aria-hidden="true">＋</span></button>
      <p class="mono">Compatibility is not automatically validated in this demo.</p>
    </form>`);

  const selects = [...dialog.querySelectorAll('select')];
  const updateTotal = () => {
    const sum = selects.reduce((total, select) => {
      const product = productById(select.value);
      return total + (product ? product.price : 0);
    }, 0);
    const output = dialog.querySelector('#build-total');
    if (output) output.textContent = formatPrice(sum);
  };

  selects.forEach(select => select.addEventListener('change', updateTotal));

  dialog.querySelector('#build-form')?.addEventListener('submit', event => {
    event.preventDefault();
    const chosen = selects.map(select => select.value).filter(Boolean);
    if (!chosen.length) {
      toast('Choose at least one component.');
      return;
    }

    chosen.forEach(id => addToCart(id, { silent: true }));
    removeOverlay(dialog, true);
    toast('Your selected parts are in the bag.');
  });
}

function toggleCompare(id) {
  if (!productById(id)) return;

  if (compareSet.has(id)) {
    compareSet.delete(id);
  } else if (compareSet.size >= 3) {
    toast('Compare up to three products at a time.');
    return;
  } else {
    compareSet.add(id);
  }

  renderCompareTray();
  syncCompareButtons();
}

function renderCompareTray() {
  let tray = document.getElementById('compare-tray');
  document.body.classList.toggle('has-compare-tray', compareSet.size > 0);

  if (!compareSet.size) {
    tray?.remove();
    return;
  }

  if (!tray) {
    tray = document.createElement('div');
    tray.id = 'compare-tray';
    tray.className = 'compare-tray';
    document.body.appendChild(tray);
  }

  tray.innerHTML = `<span>${compareSet.size} item${compareSet.size > 1 ? 's' : ''} ready to compare</span>
    <button class="button button-primary" id="compare-open" type="button">Compare now</button>
    <button class="compare-clear" id="compare-clear" type="button">Clear</button>`;
}

function syncCompareButtons() {
  document.querySelectorAll('[data-compare]').forEach(button => {
    button.classList.toggle('selected', compareSet.has(button.dataset.compare));
  });
}

function openCompare() {
  const selected = [...compareSet].map(productById).filter(Boolean);
  if (!selected.length) return;

  showDialog('Compare products.', `<div class="compare-table">
    <div class="compare-row"><b>Product</b>${selected.map(product => `<span>${escapeHTML(product.name)}</span>`).join('')}</div>
    <div class="compare-row"><b>Brand</b>${selected.map(product => `<span>${escapeHTML(product.brand)}</span>`).join('')}</div>
    <div class="compare-row"><b>Price</b>${selected.map(product => `<span>${formatPrice(product.price)}</span>`).join('')}</div>
    <div class="compare-row"><b>Rating</b>${selected.map(product => `<span>★ ${escapeHTML(product.rating)}</span>`).join('')}</div>
    <div class="compare-row"><b>Details</b>${selected.map(product => `<span>${escapeHTML(product.desc)}</span>`).join('')}</div>
  </div>`);
}

function initBackToTop() {
  if (document.getElementById('back-to-top')) return;

  const button = document.createElement('button');
  button.type = 'button';
  button.id = 'back-to-top';
  button.className = 'back-to-top';
  button.setAttribute('aria-label', 'Back to top');
  button.title = 'Back to top';
  button.innerHTML = '<span aria-hidden="true">↑</span>';
  document.body.appendChild(button);

  const updateVisibility = () => {
    button.classList.toggle('visible', window.scrollY > 320);
  };

  button.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth'
    });
  });

  window.addEventListener('scroll', updateVisibility, { passive: true });
  updateVisibility();
}

function initSalesCounter() {
  const counterEl = document.getElementById('sales-counter');
  if (!counterEl) return;

  const deltaEl = document.getElementById('sales-delta');
  let totalSold = Number(counterEl.textContent.replace(/[^0-9]/g, '')) || 1200;
  let stepQueue = 0;
  let stepTimerId = 0;

  counterEl.textContent = totalSold.toLocaleString();

  function processQueue() {
    if (!counterEl.isConnected || stepQueue <= 0) {
      stepTimerId = 0;
      return;
    }

    totalSold += 1;
    stepQueue -= 1;
    counterEl.textContent = totalSold.toLocaleString();

    stepTimerId = window.setTimeout(processQueue, 180);
  }

  const batchTimerId = window.setInterval(() => {
    if (!counterEl.isConnected) {
      window.clearInterval(batchTimerId);
      window.clearTimeout(stepTimerId);
      return;
    }
    if (document.hidden) return;

    const increment = Math.floor(Math.random() * 10) + 1;
    stepQueue += increment;
    if (deltaEl) deltaEl.textContent = `+${increment} upgrade files sold`;

    if (!stepTimerId) {
      processQueue();
    }
  }, 3000);
}

function handleDocumentClick(event) {
  const target = event.target;
  if (!(target instanceof Element)) return;

  const categoryLink = target.closest('[data-category]');
  if (categoryLink) {
    event.preventDefault();
    goToCategory(categoryLink.dataset.category);
    return;
  }

  const productTrigger = target.closest('[data-product]');
  if (productTrigger) {
    event.preventDefault();
    detailModal(productTrigger.dataset.product);
    return;
  }

  const addButton = target.closest('[data-add]');
  if (addButton) {
    event.preventDefault();
    event.stopPropagation();
    addToCart(addButton.dataset.add);
    return;
  }

  const compareButton = target.closest('[data-compare]');
  if (compareButton) {
    event.preventDefault();
    event.stopPropagation();
    toggleCompare(compareButton.dataset.compare);
    return;
  }

  const productCard = target.closest('.product-card');
  if (productCard && !target.closest('button')) {
    detailModal(productCard.dataset.detail);
    return;
  }

  const stockChip = target.closest('[data-stock]');
  if (stockChip) {
    activeFilter = stockChip.dataset.stock;
    listing?.querySelectorAll('[data-stock]').forEach(button => {
      button.classList.toggle('active', button === stockChip);
    });
    renderProducts();
    return;
  }

  if (target.closest('.menu-toggle')) {
    setMenu(!mainNav?.classList.contains('open'));
    return;
  }

  if (target.closest('.search-open')) {
    openSearch();
    return;
  }

  if (target.closest('.search-modal .modal-close')) {
    closeSearch();
    return;
  }

  if (target === searchModal) {
    closeSearch();
    return;
  }

  const suggestion = target.closest('.search-suggestions button');
  if (suggestion) {
    closeSearch();
    if (suggestion.dataset.searchProduct) detailModal(suggestion.dataset.searchProduct);
    else if (suggestion.dataset.cat) goToCategory(suggestion.dataset.cat);
    return;
  }

  if (target.closest('#account-open')) {
    openAccount();
    return;
  }

  if (target.closest('#cart-open')) {
    openCart();
    return;
  }

  if (target.closest('#builder-open')) {
    openBuilder();
    return;
  }

  if (target.closest('[data-signout]')) {
    storeState.user = null;
    saveStore();
    if (accountButton) accountButton.textContent = 'Sign in';
    removeOverlay(document.querySelector('.shop-dialog'), true);
    toast('Signed out.');
    return;
  }

  if (target.closest('#compare-clear')) {
    compareSet.clear();
    syncCompareButtons();
    renderCompareTray();
    return;
  }

  if (target.closest('#compare-open')) {
    openCompare();
    return;
  }

  const filterToggle = target.closest('.filter-toggle');
  if (filterToggle) {
    const panel = filterToggle.closest('.filter-panel');
    if (!panel) return;
    const open = panel.classList.toggle('open');
    filterToggle.setAttribute('aria-expanded', String(open));
    const icon = filterToggle.querySelector('b');
    if (icon) icon.textContent = open ? '−' : '+';
    return;
  }

  if (target.closest('#clear-filters')) {
    renderListing(activeCategory, { scroll: false });
    return;
  }

  if (target.closest('.main-nav a')) {
    setMenu(false);
  }

  if (mainNav?.classList.contains('open') && !target.closest('.site-header')) {
    setMenu(false);
  }
}

function handleDocumentChange(event) {
  const target = event.target;
  if (!(target instanceof Element)) return;

  if (target.matches('#sort-select')) {
    sortMode = target.value;
    renderProducts();
  } else if (target.matches('[data-refine]')) {
    renderProducts();
  } else if (target.matches('[data-price-input]')) {
    syncPriceFilter(target);
  }
}

function handleDocumentInput(event) {
  const target = event.target;
  if (!(target instanceof Element)) return;

  if (target.matches('[data-price-range],[data-price-input]')) {
    syncPriceFilter(target);
    return;
  }

  if (target.id === 'search-input') {
    const value = target.value.toLowerCase().trim();
    delete target.dataset.result;

    if (value.length > 1) {
      const categoryKey = Object.keys(categories).find(key =>
        categories[key].name.toLowerCase().includes(value) ||
        categories[key].short.toLowerCase().includes(value)
      );
      const product = products.find(item => matchesProduct(item, value));

      if (categoryKey) target.dataset.result = `category:${categoryKey}`;
      else if (product) target.dataset.result = `product:${product.id}`;
    }

    renderSearchSuggestions(value);
  }
}

function handleDocumentKeydown(event) {
  const target = event.target;

  if (event.key === 'Escape') {
    closeSearch();
    setMenu(false);
    removeAllOverlays(true);
    return;
  }

  if (event.key === 'Enter' && target instanceof Element && target.id === 'search-input') {
    const result = target.dataset.result;
    if (!result) return;
    closeSearch();
    if (result.startsWith('product:')) detailModal(result.slice(8));
    else if (result.startsWith('category:')) goToCategory(result.slice(9));
    return;
  }

  if (target instanceof Element && target.matches('.product-card') && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault();
    detailModal(target.dataset.detail);
  }
}

document.addEventListener('click', handleDocumentClick);
document.addEventListener('change', handleDocumentChange);
document.addEventListener('input', handleDocumentInput);
document.addEventListener('keydown', handleDocumentKeydown);
window.addEventListener('hashchange', route);
window.addEventListener('resize', () => {
  if (!isMobile()) setMenu(false);
});
window.addEventListener('storage', event => {
  if (event.key === 'nexus-theme') {
    applyTheme(event.newValue || 'dark', false);
  }
});

themeToggle?.addEventListener('click', () => {
  applyTheme(document.documentElement.dataset.theme === 'light' ? 'dark' : 'light');
});

function init() {
  if (mainNav) mainNav.id = 'main-nav';
  if (menuToggle) {
    menuToggle.setAttribute('aria-controls', 'main-nav');
    menuToggle.setAttribute('aria-expanded', 'false');
  }
  if (searchModal) {
    searchModal.id = 'search-modal';
    searchModal.setAttribute('role', 'dialog');
    searchModal.setAttribute('aria-modal', 'true');
    searchModal.inert = true;
    document.querySelectorAll('.search-open').forEach(button => {
      button.setAttribute('aria-haspopup', 'dialog');
      button.setAttribute('aria-controls', 'search-modal');
      button.setAttribute('aria-expanded', 'false');
    });
  }

  updateCartCount();
  if (storeState.user && accountButton) accountButton.textContent = storeState.user.name || 'Account';

  initCategoryMosaic();
  initBackToTop();
  initSalesCounter();
  route();
  renderSavedReviews();
  document.getElementById('review-form')?.addEventListener('submit', handleReviewSubmit);
  applyTheme(document.documentElement.dataset.theme || 'dark', false);
}

init();
