// Edita aquí tu portafolio. Para agregar un trabajo: copia una línea, pon la miniatura en assets/thumbs/
// y el ID del video de Bunny. title = obra, by = artista o cliente (opcional), sec = duración en segundos.
// Los fotogramas del hover van en assets/strips/ (tira horizontal de cuadros de 640x360).
// Categorías: videoclip (Music Videos), narrative, commercial, weddings
// featured: true = sale grande al inicio (usar en 4).
const BUNNY = "https://player.mediadelivery.net/embed/568964/";
const CATEGORIES = { videoclip: "Music Videos", narrative: "Narrative", commercial: "Commercial", weddings: "Weddings" };
const PROJECTS = [
  { img: "image08", video: "1ec76445-b37c-41c8-9106-784c2ee3804e", cat: "videoclip", title: "Rolls Along", by: "HARE", sec: 233, featured: true },
  { img: "image06", video: "877967f8-36bc-439d-9ba3-d99af2b0a144", cat: "narrative", title: "El Primer Tour de mi Vida", by: "Camilo", sec: 117, featured: true },
  { img: "image07", video: "a073f5d6-0ff8-4b46-81ae-532010990e95", cat: "narrative", title: "Uno Vuelve Siempre", by: "", sec: 30, featured: true },
  { img: "image14", video: "4f80861e-c856-4b11-b297-e18793d31830", cat: "videoclip", title: "Besándote", by: "Piso 21 feat. Anne-Marie", sec: 202, featured: true },
  { img: "image03", video: "340a995b-5269-4390-8238-9505b60396b0", cat: "weddings", title: "David & Karay", by: "", sec: 461 },
  { img: "image23", video: "132f4c5d-53d8-439d-9391-216a410770f9", cat: "videoclip", title: "Some Day (Live)", by: "Haro & The Dark", sec: 313 },
  { img: "image19", video: "90385b05-e3b7-43e2-bfe5-f58c0030f570", cat: "weddings", title: "Alyssa & Mike", by: "", sec: 472 },
  { img: "image26", video: "286c6512-884d-4beb-af61-17a155230431", cat: "videoclip", title: "The Night", by: "XINIX", sec: 154 },
  { img: "image13", video: "11ff607a-a481-4917-8c2c-023bffb9254d", cat: "weddings", title: "Margaret & Coady", by: "", sec: 300 },
  { img: "image05", video: "d61ab342-0a3c-488c-a784-dd803a08e616", cat: "videoclip", title: "My Year", by: "12 Rods", sec: 183 },
  { img: "image11", video: "1220beb2-9860-4b88-b246-b9d49e5877a9", cat: "commercial", title: "Book Toss", by: "Pefin", sec: 26 },
  { img: "image04", video: "0d83c60e-bc4e-4c5c-a29e-e9ec3a15861c", cat: "videoclip", title: "Future You and Me (Remix)", by: "Seanloui Dumas feat. Aske", sec: 140 },
  { img: "image09", video: "a38113ad-335a-4e3a-bd50-fde3ee8906a3", cat: "commercial", title: "10th Anniversary", by: "NEACOL", sec: 192 },
  { img: "image21", video: "9f5a8ee0-436b-4e86-b885-14db3cebf22a", cat: "narrative", title: "Historias con Luz Verde", by: "La Jefe de la Canoa", sec: 265 },
  { img: "image31", video: "0cf6694b-b29e-4d44-97e2-f4d7aca55d43", cat: "weddings", title: "Corinna & Christopher", by: "", sec: 291 },
  { img: "image17", video: "f671ddf1-b66d-4f6c-abd4-e56fd223ce00", cat: "commercial", title: "Dull Knives", by: "Artisan Revere", sec: 18 },
  { img: "image22", video: "8f3b6a96-8e31-40f2-9304-d8d1dd56b258", cat: "videoclip", title: "Doof Festival 2018", by: "", sec: 159 },
  { img: "image10", video: "5a0d4b08-49ef-4e93-8b91-a5009246ffea", cat: "weddings", title: "Kate & Seth", by: "", sec: 152 },
  { img: "image25", video: "f2486c7d-2b2e-4385-bddb-6edc6911f27b", cat: "videoclip", title: "Pins & Needles", by: "Fuzzrd", sec: 252 },
  { img: "image35", video: "a8adaa5c-1c06-4363-b155-bcb1e3606906", cat: "narrative", title: "Off the Sofa", by: "The Amazon — Trailer", sec: 85 },
  { img: "image34", video: "52a9c7b8-1609-488d-a78c-7fb609d2db95", cat: "weddings", title: "Ciana & Thomas", by: "", sec: 346 },
  { img: "image29", video: "15538dee-b856-4184-bef6-fb462d94428d", cat: "videoclip", title: "Choose to Love", by: "J-Calvin", sec: 375 },
  { img: "image12", video: "bb442e15-de95-4784-bd42-0a2c4410d8f7", cat: "narrative", title: "Con música transformamos la ciudad", by: "", sec: 136 },
  { img: "image30", video: "e57b49d5-2479-458b-a68d-ae2f7baaa744", cat: "videoclip", title: "Unhappy Kathy", by: "The Very Bad Days", sec: 333 },
  { img: "image33", video: "6af5e2f9-5bd5-44ea-9126-01d7704d6a36", cat: "commercial", title: "CDT", by: "Nu Bank", sec: 18 },
  { img: "image32", video: "492a1b1a-715e-4ce1-b55f-3545f317b49f", cat: "videoclip", title: "Debí", by: "Dob Disla", sec: 231 },
  { img: "image27", video: "24c147cf-bf56-40c7-98d0-995f20d77fca", cat: "weddings", title: "Madisen & Max", by: "", sec: 322 },
  { img: "image37", video: "1f34ce99-6141-4010-aa76-57b8ee9c8fc4", cat: "commercial", title: "Travel Excites Me", by: "Kinto", sec: 35 },
  { img: "image18", video: "65ac9014-eb76-4fa4-9af0-35583d799e9d", cat: "commercial", title: "Dile hola a la nueva era de la energía", by: "Celsia", sec: 44 },
  { img: "image15", video: "7cd91ff6-421f-4b0f-8b18-0d00c6d39484", cat: "weddings", title: "Jacqueline & Josh", by: "", sec: 290 },
  { img: "image38", video: "3598f38e-509a-4e62-aa57-196d86b92001", cat: "videoclip", title: "Trap God", by: "Streets", sec: 219 },
  { img: "image39", video: "e414f599-cc8e-46d5-938e-d328a0f43512", cat: "commercial", title: "Negocio de Desarrollo Urbano", by: "Grupo Argos", sec: 119 },
  { img: "image40", video: "06c8eb94-08e9-436f-b057-9d515db00601", cat: "videoclip", title: "Real You", by: "Zack King", sec: 241 },
  { img: "image41", video: "0fb5c7ce-86db-4376-9e23-53b957bb3558", cat: "commercial", title: "Luisa administra más fácil", by: "Alegra", sec: 35 },
  { img: "image24", video: "beabd390-9fca-4cb5-9324-7f8af3fbb20d", cat: "videoclip", title: "Calabasas Freestyle", by: "Cam Swank", sec: 83 },
  { img: "image20", video: "8b36da29-e9a5-4718-889a-5c2b79d6993b", cat: "narrative", title: "Voces Sin Camino", by: "", sec: 1522 },
  { img: "image16", video: "e3ff935a-10b1-43e0-89a3-ec25ebed77b0", cat: "videoclip", title: "Skate Project", by: "The Young Lo", sec: 181 },
  { img: "image36", video: "c65543f6-31f1-4fcf-bd49-a02142515b4a", cat: "videoclip", title: "Irene Ashu", by: "Movement Director", sec: 30 },
  { img: "image02", video: "f1b32231-e306-447d-82b8-14bd0b1331d3", cat: "narrative", title: "Golden Gate Bridge", by: "Robbie Moore", sec: 322 },
  { img: "image28", video: "bea57ac0-1b49-4093-990b-b120180e1fe4", cat: "videoclip", title: "Postcards from the Heart", by: "Gia Levé", sec: 184 },
];
