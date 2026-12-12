# Kahaani Trails

Family group trips from Ghaziabad, Delhi and Noida. A single-page site (`index.html`) with 10 trips, day-by-day timed itineraries, a seat plan, an enquiry form that opens WhatsApp, and a "Plan my trip" chat that matches a family to the best trip.

## Plan my trip chat

The chat works out of the box with a rule-based matcher (English and Hinglish), no server needed. To add a short AI-written note after each recommendation, deploy `server/` (see `server/README.md`) and set `CHAT_API` near the top of the chat script in `index.html` to its URL.

**Never put an API key in `index.html` or in this repo.** The key lives only in the proxy's `ANTHROPIC_API_KEY` environment variable.

## Photo credits

Photos are from Wikimedia Commons under free licences (all CC BY-SA 4.0 unless noted); each is credited in the site footer and trip gallery.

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

Remaining trips currently show illustrations until free-licence photos are added.
