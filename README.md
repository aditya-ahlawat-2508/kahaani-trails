# Kahaani Trails

Family group trips from Ghaziabad, Delhi and Noida. A single-page site (`index.html`) with 10 trips, day-by-day timed itineraries, a seat plan, an enquiry form that opens WhatsApp, and a "Plan my trip" chat that matches a family to the best trip.

## Plan my trip chat

The chat works out of the box with a rule-based matcher (English and Hinglish), no server needed. To add a short AI-written note after each recommendation, deploy `server/` (see `server/README.md`) and set `CHAT_API` near the top of the chat script in `index.html` to its URL.

**Never put an API key in `index.html` or in this repo.** The key lives only in the proxy's `ANTHROPIC_API_KEY` environment variable.

## Photo credits

Photos are from Wikimedia Commons under free licences (licence shown per photo); each is credited in the site footer.

### Braj Day Trip: Vrindavan & Barsana
- Prem Mandir, Vrindavan: Vijayanrajapuram, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Prem_mandir_vrindavan_India-_April_2026-uploads_by_Vijayan_Rajapuram_-_02.jpg)
- Radha Rani Temple, Barsana: Kridha20, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Radharani_Temple_Barsana_3.jpg)
- Radha Rani Temple on the Barsana hill: Gyanendrasinghchauha…, [CC BY 3.0](https://commons.wikimedia.org/wiki/File:Shri_Radha_Rani_Temple_Barsana_-_panoramio.jpg)
- Banke Bihari Temple, Vrindavan: Guptaele, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Banke_Bihari_Temple,_Vrindavan,_Mathura,_Uttar_Pradesh,_India_(2010).jpg)
- ISKCON temple, Vrindavan: Kridha20, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Iskcon_Vrindavan.jpg)
- Evening lamps at Keshi Ghat on the Yamuna: Aliva Sahoo, [CC BY-SA 3.0](https://commons.wikimedia.org/wiki/File:Keshi_Ghat_(31762).jpg)
- Kirti Mandir, Barsana: Aliva Sahoo, [CC BY-SA 3.0](https://commons.wikimedia.org/wiki/File:Kirti_Mandir_(22114).jpg)
### Golden Desert: Jodhpur & Jaisalmer
- Jaisalmer Fort's golden sandstone walls: Clément Bardot, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Jaisalmer_Fort,_India.jpg)
- Mehrangarh Fort, Jodhpur: Jakub Hałun, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:20191210_Mehrangarh_Fort,_Jodhpur_1016_7834.jpg)
- Sunset over the sand dunes near Jaisalmer: Timothy A. Gonsalves, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Sunset_Sand_Dunes_Jaisalmer_Dec14_DSC_6540.jpg)
- Carved windows of Mehrangarh Fort: Yann (talk), [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Mehrangarh_Fort_2,_Jodhpur,_Rajasthan,_India.jpg)
- A folk musician playing in the Thar desert: Ihsanwayfarer, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Rajasthan_Folk_Music.jpg)
### Golden Temple & Wagah: Amritsar
- The Golden Temple at night: Marsmux, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Golden_Temple_nighttime.jpg)
- The Golden Temple (Harmandir Sahib): Oleg Yunakov, [CC BY-SA 3.0](https://commons.wikimedia.org/wiki/File:Hamandir_Sahib_(Golden_Temple).jpg)
- The Golden Temple and its sacred pool: Paulrudd, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Sikh_pilgrim_at_the_Golden_Temple_(Harmandir_Sahib)_in_Amritsar,_India.jpg)
- Jallianwala Bagh memorial: Bijay chaurasia, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Panorama_of_Jallianwala_Bagh-IMG_6348.jpg)
### Snow & Tunnel: Manali, Sissu & Koksar
- Snow play at Solang Valley: Bleezebub, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Solang_valley_under_snow,_2015.jpg)
- Beas Valley near Manali: Biswarup Ganguly (derivative: UnpetitproleX), [CC BY 3.0](https://commons.wikimedia.org/wiki/File:Beas_Valley_-_Palchan_-_Kullu_2014-05-10_(edit).jpg)
- Mountains and wildflowers near Sissu, Lahaul: Timothy Gonsalves, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Wildflowers_Mountains_Sissu_Lahaul_Jul19_D72_10447.jpg)
- The road near the Atal Tunnel, Rohtang: Jagseer S Sidhu, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Atal_Tunnel_01_(cropped).jpg)
- Hidimba Devi Temple, Manali: Ganesh Mohan T, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Hidimba_Devi_Temple,_Dhungri_Manali_3.jpg)
### Apple Country: Chail, Shimla, Theog & Narkanda
- Snowfall in Shimla: UnpetitproleX, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Longwood_(Shimla).jpg)
- Snowy hillside homes, Narkanda: Gv3101992, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Narkanda_India1.jpg)
- Shimla town on its hillside: Navneet Sharma, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Cityscape_of_Shimla.jpg)
- The palace at Chail: Shubhankar Sakalkale, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:The_Palace_at_Chail_near_Shimla.jpg)
- Himalayan peaks seen from Narkanda: Ashish Gupta from Noida, India, [CC BY 2.0](https://commons.wikimedia.org/wiki/File:Narkanda_DSC_5958_(22095899772).jpg)
### Hidden Himachal: Jibhi, Shoja & Shangarh
- Jalori Pass meadow and forest: Manish57335, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Jalori_Pass.jpg)
- Camping at Jalori Pass: Manish57335, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Camping_at_Jalori_pass.jpg)
- Jibhi waterfall gate: Rohan Pinto, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Jibhi_Waterfall_Gate.jpg)
### Lakes & Forts: Udaipur & Chittorgarh
- Lake Pichola at sunset, Udaipur: UnpetitproleX, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Lake_Pichola_at_sunset,_Udaipur,_Rajasthan,_India.jpg)
- City Palace seen from Lake Pichola: Jakub Hałun, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:City_Palace,_Udaipur,_20191207_1542_7282.jpg)
- City Palace, Udaipur: Jakub Hałun, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:20191207_City_Palace,_Udaipur_1701_7325.jpg)
- Carved temple inside Chittorgarh Fort: Navneet Sharma, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Shiva_Temple_Chittaurgarh_Fort.jpg)
- Badal Mahal, Kumbhalgarh Fort: Sharvarism, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Scenic_view_of_The_Badal_Mahal.jpg)
- Fort wall and bastion, Kumbhalgarh: Sharvarism, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:The_bastion_with_the_fortification_wall.jpg)
### River to Ridge: Rishikesh, Mussoorie & Chakrata
- Lakshman Jhula, Rishikesh: McKay Savage from London, UK, [CC BY 2.0](https://commons.wikimedia.org/wiki/File:Rishikesh,_Lakshman_Jhula.jpg)
- The Ganga and the suspension bridge, Rishikesh: आशीष_भटनागर, [CC BY-SA 3.0](https://commons.wikimedia.org/wiki/File:Lakshman_jhula,_Rishikesh_2.jpg)
### Source of the Ganga: Tehri, Uttarkashi, Harsil & Gangotri
- Tehri Lake: PahadiBhulli, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Tehri_Lake.jpg)
- Harsil valley and the Bhagirathi: Harshit SR, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Harsil_Valley,_Uttarkashi,_Uttarakhand.jpg)
- Deodar forest in Harsil valley: Harshit SR, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Harsil_Valley.jpg)
- Harsil valley: Jaisingh rathore at en.wikipedia, [CC BY 2.5](https://commons.wikimedia.org/wiki/File:Harsil_Vally.jpg)
### Temples & Meadows: Badrinath, Chopta & Tungnath
- Badrinath Temple: Vishwanath Negi, [CC BY 4.0](https://commons.wikimedia.org/wiki/File:Badrinath_Temple,_Uttarakhand_(Photo-_Vishwanath_Negi).jpg)
- Badrinath Temple in the early morning: Bahuln89, [CC BY-SA 3.0](https://commons.wikimedia.org/wiki/File:Badrinath_temple_in_early_morning.JPG)
- Tungnath Temple: Varun Shiv Kapur, [CC BY 2.0](https://commons.wikimedia.org/wiki/File:Tungnath_temple.jpg)
- Chandrashila peak from Tungnath: Navdeep Gusain, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Chandrashila_peak_from_Tungnath_Temple.jpg)
### Lakes & Orchards: Nainital, Bhimtal & Mukteshwar
- Boats on Naini Lake, Nainital: Praveen Singh Bisht, [CC BY 2.0](https://commons.wikimedia.org/wiki/File:Naini_Lake,_Nainital,_Uttarakhand,_India.jpg)
- Bhimtal Lake: Subhrajyoti07, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Panoramic_view_of_Bhimtal_lake_from_Aquarium_Island_Cafe_by_The_Lake_Hill.jpg)
- Hills across Bhimtal Lake: Subhrajyoti07, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:View_of_the_hill_across_the_Bhimtal_lake.jpg)
- Naini Lake, Nainital: Patil Srushti, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Naini_lake_of_Nainital.jpg)

## Redesign v4 (source and build)

The page is built from `src/`: `template-v3.html` (the previous page, whose script logic is reused), `style.css`, `body.html`, `helpers.js` and `extra.js` (new layout, shortlist, film button and GSAP motion), plus the data files `trips2.json`, `photos.json` and `detail.json`. Run `cd src && python3 build.py` to write `index.html`. Change the departure date in the `DEP` line of `src/template-v3.html`.

Animations use GSAP 3.15.1 (ScrollTrigger, SplitText, Flip), self-hosted in `vendor/` under GSAP's no-charge standard licence. Motion is transform and opacity only and switches off when the phone asks for reduced motion. Card and mood photos use 720px WebP copies in `images/t/`.
