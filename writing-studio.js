(function (root) {
  const CATS = ["Bar charts","Line graphs","Pie charts","Tables","Processes","Maps","Mixed charts"];
  const EX = [{"id":"bar1","cat":0,"title":"Spending on consumer goods","prompt":"The bar chart compares annual spending on four consumer goods in two fictional countries in 2024.","kind":"bar","data":{"labels":["Books","Clothing","Electronics","Furniture"],"series":[["Country A",[120,240,380,200]],["Country B",[160,300,320,180]]],"unit":"$ per person"},"phrases":["spent more on","the highest figure","compared with","whereas","a difference of"],"logic":["Compare the highest and lowest categories in both countries.","Group electronics and clothing, then books and furniture.","Support the comparisons with figures; use past tense."],"model":"The bar chart compares the amounts of money spent per person on four categories of consumer goods in two countries in 2024. The figures are given in dollars.\n\nOverall, electronics accounted for the highest expenditure in both countries, while books received the least spending. Country A spent more on electronics and furniture, whereas Country B recorded higher figures for clothing and books.\n\nIn Country A, expenditure on electronics stood at $380 per person, which was $60 higher than the corresponding figure for Country B. Clothing was the second most expensive category in both countries, although spending on this item was greater in Country B, at $300, compared with $240 in Country A.\n\nTurning to the remaining categories, people in Country A spent $200 on furniture, slightly more than the $180 recorded in Country B. Books showed the opposite pattern, with figures of $120 and $160 respectively. The gap between the countries was therefore smaller for furniture than for any of the other three categories.","origin":"Original training exercise"},{"id":"bar2","cat":0,"title":"Library membership over time","prompt":"The bar chart shows library membership by age group in a fictional town in 2010, 2015 and 2020.","kind":"bar","data":{"labels":["2010","2015","2020"],"series":[["Under 18",[20,25,30]],["18–59",[45,50,55]],["60+",[15,20,35]]],"unit":"Hundreds of members"},"phrases":["rose from ... to","increased by","remained the largest","more than doubled","by the end of the period"],"logic":["Find the dominant age group and fastest-growing group.","Compare 2010 and 2020, with 2015 as supporting detail.","Use numbers of members rather than percentages."],"model":"The bar chart shows how the number of library members in a town changed across three age groups between 2010 and 2020. Membership figures are presented in hundreds.\n\nOverall, all three groups experienced growth over the period. Adults aged between 18 and 59 formed the largest group throughout, while the number of older members increased the most and eventually exceeded that of members under 18.\n\nIn 2010, there were 4,500 members in the 18–59 age group, compared with 2,000 children and teenagers and 1,500 people aged 60 or over. By 2015, membership in each category had risen by 500. The ranking of the three groups was therefore unchanged at this point.\n\nOver the following five years, the number of adult members increased further to 5,500, and membership among younger people reached 3,000. However, the most substantial change occurred in the oldest group, whose figure rose from 2,000 to 3,500 during the same interval. In total, membership among older people more than doubled over the ten years.","origin":"Original training exercise"},{"id":"line1","cat":1,"title":"Transport choices","prompt":"The line graph shows the percentage of commuters using three modes of transport in a fictional city from 2000 to 2020.","kind":"line","data":{"labels":["2000","2005","2010","2015","2020"],"series":[["Car",[30,38,45,52,60]],["Train",[50,42,35,28,20]],["Bus",[20,20,20,20,20]]],"unit":"%"},"phrases":["rose steadily","fell from ... to","overtook","remained unchanged","the corresponding figure"],"logic":["Identify the contrasting trends for cars and trains.","Mention the stable bus share and the change in ranking.","Use selected years to show how the trends developed."],"model":"The line graph illustrates the proportions of commuters who travelled by car, train and bus in a city over a twenty-year period, from 2000 to 2020.\n\nOverall, car use became considerably more common, while the proportion of people travelling by train fell. The car replaced the train as the most popular means of transport during the period, whereas the figure for buses remained unchanged.\n\nIn 2000, half of all commuters travelled by train, making this the leading form of transport at the time. The corresponding figure for cars was considerably lower, at 30%. Over the next ten years, the proportion of car users rose to 45%, while train use decreased to 35%. Cars had therefore become the most common option by 2010.\n\nThese opposing trends continued in the second half of the period. By 2020, car use had reached 60%, exactly double its initial figure, while train use had fallen to 20%. In contrast, bus travel accounted for one fifth of all journeys in every year shown, ending at the same level as train travel.","origin":"Original training exercise"},{"id":"pie1","cat":2,"title":"Household budgets","prompt":"The pie charts compare the distribution of household expenditure in a fictional region in 2000 and 2020.","kind":"pie","data":{"labels":["Housing","Food","Transport","Leisure","Other"],"series":[["2000",[30,30,15,10,15]],["2020",[40,20,20,15,5]]],"unit":"%"},"phrases":["accounted for","made up","a fifth of","percentage points","the combined share"],"logic":["Identify the largest shares and the major shift.","Compare rising categories and declining categories.","Distinguish percentage points from percentage change."],"model":"The two pie charts illustrate how households in a region allocated their expenditure to five categories in 2000 and 2020.\n\nOverall, housing became the largest expense in 2020, having shared first place with food in 2000. The proportions spent on housing, transport and leisure increased, whereas food and other expenses accounted for smaller shares of household budgets.\n\nIn 2000, housing and food each made up 30% of total expenditure. Twenty years later, the figure for housing had risen by ten percentage points to 40%, while food had fallen by the same amount to 20%. Together, these two essential categories continued to represent 60% of total spending despite the change in their relative importance.\n\nTransport and other expenses each accounted for 15% at the beginning of the period, compared with 10% for leisure. By 2020, the proportion spent on transport had increased to one fifth, and leisure had reached 15%. In contrast, the share allocated to other expenses declined to just 5%, making it the smallest category in the second chart.","origin":"Original training exercise"},{"id":"table1","cat":3,"title":"Public transport systems","prompt":"The table compares three measures of urban rail systems in four fictional cities in 2024.","kind":"table","data":{"headers":["City","Network (km)","Stations","Trips (million)"],"rows":[["A",180,90,420],["B",240,120,350],["C",85,45,150],["D",120,60,280]]},"phrases":["had the longest network","recorded the highest number","respectively","followed by","despite having"],"logic":["Find the leader for each column.","Separate network size from usage.","Do not assume a causal relationship between them."],"model":"The table provides information about urban rail services in four cities in 2024, comparing the length of their networks, the number of stations and the annual number of passenger trips.\n\nOverall, City B had the most extensive rail system in terms of both distance and stations. However, City A recorded the greatest number of passenger journeys. City C had the lowest figures in all three categories.\n\nIn terms of infrastructure, City B had 240 kilometres of railway and 120 stations, compared with 180 kilometres and 90 stations in City A. The systems in the other two cities were smaller. City D had a network of 120 kilometres with 60 stations, while City C had only 85 kilometres of track and 45 stations.\n\nThe ranking was slightly different when passenger numbers were considered. Despite having a shorter network than City B, City A recorded 420 million trips, 70 million more than City B. City D ranked third, with 280 million journeys, followed by City C, where the annual figure was 150 million.","origin":"Original training exercise"},{"id":"table2","cat":3,"title":"Population projections","prompt":"The table shows the actual and projected populations of three fictional towns, in thousands.","kind":"table","data":{"headers":["Town","2020 actual (000s)","2030 forecast (000s)","2040 forecast (000s)"],"rows":[["Northfield",120,150,180],["Westhaven",90,100,110],["Eastbrook",150,140,130]]},"phrases":["is projected to","is expected to decline","by 2040","will overtake","stood at"],"logic":["Separate actual data from projections.","Highlight the reversal between Northfield and Eastbrook.","Use forecast language for 2030 and 2040."],"model":"The table compares the populations of three towns in 2020 and provides forecasts for 2030 and 2040. All figures are expressed in thousands of people.\n\nOverall, Northfield and Westhaven are predicted to grow, while Eastbrook is expected to experience a gradual population decline. Although Eastbrook was the largest town in 2020, Northfield is forecast to take its place by 2030. Westhaven is expected to remain the smallest throughout the period.\n\nIn 2020, Eastbrook had a population of 150,000, which was 30,000 higher than that of Northfield. By 2030, however, the population of Eastbrook is projected to fall to 140,000, whereas Northfield is expected to reach 150,000. This difference is predicted to widen further by 2040, when the two figures are forecast to stand at 130,000 and 180,000 respectively.\n\nWesthaven had 90,000 residents in 2020. Its population is forecast to rise by 10,000 in each of the following decades, reaching 110,000 in 2040. This represents a more modest increase than the projected growth of 60,000 in Northfield.","origin":"Original training exercise"},{"id":"process1","cat":4,"title":"Recycling glass bottles","prompt":"The diagram illustrates a simplified glass-bottle recycling process.","kind":"process","data":{"stages":["Used bottles collected","Sorted by colour","Washed","Crushed","Melted in a furnace","Moulded into new bottles","Filled and delivered"],"cycle":false},"phrases":["are collected","once they have been sorted","are then crushed","before being","the final stage"],"logic":["Summarise input, transformation and output.","Group collection and preparation, then manufacturing and distribution.","Use present simple passive; avoid inventing extra stages."],"model":"The diagram illustrates the stages involved in recycling used glass bottles and returning them to the market in the form of new containers.\n\nOverall, the process begins with the collection of discarded bottles and ends with the distribution of new, filled bottles. It involves two broad phases: the preparation of waste glass and the manufacture of new containers from this material.\n\nInitially, used glass bottles are collected and taken to a sorting facility, where they are separated according to their colour. Once this sorting stage has been completed, the bottles are washed. The clean glass is then crushed, changing the discarded containers into smaller pieces suitable for the next stage of the process.\n\nFollowing this preparation, the crushed glass is transferred to a furnace, where it is melted. The resulting material is then moulded into new bottles. At this point, the original waste glass has been transformed into usable containers. In the final two operations, the bottles are filled and subsequently delivered, completing the recycling process shown in the diagram.","origin":"Original training exercise"},{"id":"process2","cat":4,"title":"Life cycle of a butterfly","prompt":"The diagram shows a simplified four-stage butterfly life cycle.","kind":"process","data":{"stages":["Eggs on leaves","Caterpillar (larva) feeds and grows","Pupa (chrysalis)","Adult butterfly emerges"],"cycle":true},"phrases":["hatches from","develops into","undergoes a transformation","emerges from","the cycle begins again"],"logic":["State that it is a repeating cycle.","Describe the development in order, not as a manufacturing process.","Use active verbs for natural development."],"model":"The diagram illustrates the life cycle of a butterfly, showing its development from an egg to a fully grown adult.\n\nOverall, there are four main stages in this repeating cycle. The butterfly initially develops inside an egg before passing through the caterpillar and pupa stages. An adult butterfly eventually emerges and produces eggs, allowing the process to begin again.\n\nAt the beginning of the cycle, eggs are laid on leaves. A young caterpillar, also known as a larva, subsequently hatches from an egg. During this second stage, the caterpillar feeds and grows. It differs considerably in appearance from the adult butterfly shown at the end of the cycle. Once this period of growth is complete, the caterpillar develops into a pupa, which is also called a chrysalis.\n\nThe third stage is followed by a major change in form, as the adult butterfly emerges from the chrysalis. The adult represents the final stage of development in the diagram. The cycle is repeated when eggs are laid on leaves again.","origin":"Original training exercise"},{"id":"map1","cat":5,"title":"A town park redevelopment","prompt":"The maps show a fictional park in 2010 and 2025. North is at the top.","kind":"map","data":{},"phrases":["was replaced by","was converted into","to the north of","was constructed","remained in the same location"],"logic":["Identify the shift towards recreational facilities.","Group changes geographically around the central path.","Mention the unchanged path and avoid unsupported reasons."],"model":"The maps illustrate the changes made to a town park between 2010 and 2025.\n\nOverall, the park became more developed, with new facilities for recreation and visitors. The main north–south path remained in its original position, while substantial alterations took place on both sides of it.\n\nIn 2010, the north-western corner of the park contained a garden, and an open field occupied the south-western area. By 2025, the garden had been replaced by a cafe, while a playground had been constructed on the site of the former field. These changes meant that the western side of the park contained two new facilities instead of the previous green spaces.\n\nOn the eastern side, a pond was located in the north in 2010, with a wooded area to its south. The pond remained in the same location in 2025, but the trees in the south-east were removed and replaced with a sports court. Meanwhile, the entrance and the central path linking the northern and southern boundaries of the park were unchanged.","origin":"Original training exercise"},{"id":"mixed1","cat":6,"title":"Museum visitors and visitor profile","prompt":"The bar chart shows annual visitors to a museum, while the pie chart shows their age distribution in 2024.","kind":"mixed","data":{"bar":{"labels":["2020","2022","2024"],"series":[["Visitors",[60,80,100]]],"unit":"Thousands"},"pie":{"labels":["Under 18","18–39","40–59","60+"],"series":[["2024",[20,40,25,15]]],"unit":"%"}},"phrases":["while the pie chart illustrates","increased by","accounted for","the largest proportion","combined"],"logic":["Summarise the trend and the largest age category.","Use one body paragraph per visual.","Do not infer age trends from a single-year profile."],"model":"The bar chart shows the total number of visitors to a museum in 2020, 2022 and 2024, while the pie chart illustrates the distribution of visitors by age in the final year.\n\nOverall, the museum attracted an increasing number of people over the period shown. In 2024, adults aged 18 to 39 represented the largest group of visitors, whereas those aged 60 or above accounted for the smallest proportion.\n\nIn 2020, the museum received 60,000 visitors. This figure rose to 80,000 in 2022 and continued to grow over the next two years, reaching 100,000 in 2024. The total increase was therefore 40,000, with equal rises of 20,000 between each of the three years presented in the bar chart.\n\nRegarding the age profile in 2024, people aged 18 to 39 made up 40% of visitors, followed by the 40–59 age group at 25%. Visitors under 18 represented one fifth of the total, while those aged 60 and over accounted for the remaining 15%. Together, the two adult groups aged 18 to 59 constituted 65% of all visitors.","origin":"Original training exercise"},{"id":"line2","cat":1,"title":"Electricity demand: peaks and forecasts","prompt":"The line graph shows electricity demand in two fictional regions between 2010 and 2040. Figures for 2030 and 2040 are projections.","kind":"line","data":{"labels":["2010","2015","2020","2030*","2040*"],"series":[["North",[40,65,50,70,85]],["South",[60,55,55,50,45]]],"unit":"GWh (* forecast)","forecast":2},"phrases":["reached a peak","fell back to","remained constant","is projected to","overtake"],"logic":["Separate recorded data from predictions.","Overview: North fluctuated then is forecast to rise; South is expected to decline overall.","Body 1: historical figures and turning points. Body 2: forecast trends and final comparison."],"model":"The line graph compares electricity demand in two regions from 2010 to 2020 and gives projections for 2030 and 2040. Demand is measured in gigawatt hours (GWh).\n\nOverall, demand in the North fluctuated during the historical period but is expected to rise substantially in the future. In contrast, the South is forecast to experience a gradual decline. The North is predicted to overtake the South again by 2030.\n\nIn 2010, the South consumed 60 GWh of electricity, compared with 40 GWh in the North. Over the following five years, demand in the North climbed to 65 GWh, before falling back to 50 GWh in 2020. Meanwhile, the figure for the South dropped to 55 GWh in 2015 and remained at that level in 2020.\n\nBy 2030, demand in the North is projected to reach 70 GWh, which is 20 GWh higher than the corresponding figure for the South. This gap is expected to widen to 40 GWh by 2040, as the two figures reach 85 and 45 GWh respectively.","origin":"Original training exercise"},{"id":"pie2","cat":2,"title":"Travel choices in two cities","prompt":"The pie charts compare the percentage of journeys made by four means of transport in two fictional cities in 2025.","kind":"pie","data":{"labels":["Car","Bus","Rail","Walking"],"series":[["City A",[45,25,20,10]],["City B",[25,30,35,10]]],"unit":"%"},"phrases":["accounted for","the largest share","one quarter","percentage points","respectively"],"logic":["Compare cities in the same year; do not describe a rise or fall.","Overview: different leading modes, identical walking shares.","Body 1: cars and rail. Body 2: bus and walking."],"model":"The pie charts illustrate how journeys in two cities were divided among four forms of transport in 2025. The figures are expressed as percentages of all journeys in each city.\n\nOverall, cars were the most widely used form of transport in City A, whereas rail accounted for the largest share in City B. Walking was the least common option in both places, and its share was identical in the two cities. The greatest difference between the cities was in car use.\n\nIn City A, 45% of journeys were made by car, compared with only 25% in City B, a difference of 20 percentage points. Rail travel showed the opposite pattern, making up 35% of journeys in City B but just one fifth in City A.\n\nBus travel represented a quarter of journeys in City A and 30% in City B. Taken together, buses and trains accounted for 45% of journeys in the former city and 65% in the latter. Finally, walking made up one tenth of the total in each city.","origin":"Original training exercise"},{"id":"table3","cat":3,"title":"University study facilities","prompt":"The table compares student numbers, study spaces, weekly opening hours and annual visits at four fictional university libraries in 2025.","kind":"table","data":{"headers":["Library","Students","Study spaces","Hours/week","Visits (thousands)"],"rows":[["North",12000,800,84,480],["East",8000,600,70,320],["South",15000,900,98,540],["West",6000,400,56,180]]},"phrases":["the corresponding figure","in terms of","ranked second","twice as many","recorded"],"logic":["Read all units before comparing: visits are in thousands.","Overview: South leads on all measures; West has the lowest figures.","Group scale (students and spaces) separately from usage and hours; avoid listing every cell."],"model":"The table provides information on four university libraries in 2025, comparing student populations, the number of study spaces, weekly opening hours and annual visits. Visitor figures are given in thousands.\n\nOverall, the South library had the largest student population and the greatest number of study spaces. It also opened for the most hours and received the most visits. By contrast, the West library had the lowest figures in every category.\n\nThe South and North libraries served 15,000 and 12,000 students respectively. The former provided 900 study spaces, while the latter had 800. The East library served 8,000 students with 600 spaces available. West was smaller, with 6,000 students and only 400 spaces. North therefore offered twice as many study spaces as West.\n\nIn terms of opening hours, South was open for 98 hours per week, compared with 84 at North, 70 at East and 56 at West. South recorded 540,000 visits during the year, ahead of North at 480,000. East received 320,000 visits, while the figure for West was just 180,000.","origin":"Original training exercise"},{"id":"process3","cat":4,"title":"How a solar water heater works","prompt":"The diagram shows the operation of a simplified solar water heating system.","kind":"process","data":{"stages":["Cold water enters the storage tank","Pump sends water to roof collector","Sunlight heats water in the collector","Heated water returns to the tank","Hot water flows to household taps"],"cycle":false,"mechanism":true},"phrases":["flows into","is pumped through","absorbs heat","returns to","is supplied to"],"logic":["Identify the purpose and main components, not just the sequence.","Overview: solar energy heats circulating water, which is stored and supplied.","Body 1: input and heating. Body 2: return, storage and delivery; use present tense."],"model":"The diagram illustrates how a simplified solar water heater supplies hot water to a household. The system consists of a storage tank, a pump, a solar collector on the roof and pipes that connect these components to the household taps.\n\nOverall, the system uses energy from the sun to heat water. Water is circulated between the tank and the collector before the heated water is supplied to the household. The pump enables the water to move through the heating system.\n\nFirst, cold water enters the storage tank. A pump then draws water from the tank and sends it through a pipe to the collector on the roof. At this stage, the collector receives sunlight, and heat is transferred to the water as it passes through the collector.\n\nThe heated water then flows through a return pipe into the storage tank, where it is kept until required. Water can continue to circulate between the tank and the collector. Finally, when hot water is needed, it is delivered from the tank through a separate pipe to the taps in the house.","origin":"Original training exercise"},{"id":"map2","cat":5,"title":"Library floor plan: proposed redesign","prompt":"The plans show the current layout of a fictional library and a proposed redesign. North is at the top of each plan.","kind":"floor","data":{},"phrases":["is currently located","is planned to be","will be converted into","will be relocated","will remain unchanged"],"logic":["Use present tense for the current layout and future language for proposals.","Overview: a larger reading area and digital facilities; entrance and desk stay.","Group changes by north and south halves, not just a list of rooms."],"model":"The plans illustrate the current layout of a library and a proposal for its future redevelopment. Both plans show the same rectangular building with an entrance in the centre of the southern wall.\n\nOverall, the proposed layout will provide a larger reading area and introduce a room for computers. The main entrance and reception desk will remain in their current positions, while the existing storage room and children's area will be reorganised.\n\nAt present, the north-western part of the library contains bookshelves, with a reading area occupying the north-eastern corner. Under the proposed design, the bookshelves will be removed from the north-western corner and the reading area will be extended across the entire northern half of the building.\n\nIn the southern half, the storage room is currently situated to the west of the entrance, with the children's area on the opposite side. The former storage room will become a children's area, while the space currently occupied by the children's section will be converted into a computer room. The reception desk will stay immediately inside the entrance.","origin":"Original training exercise"},{"id":"mixed2","cat":6,"title":"Station usage and ticket types","prompt":"The table shows annual passenger journeys at three stations in a fictional city in 2024. The pie chart shows the distribution of ticket types across these stations in the same year.","kind":"tablepie","data":{"table":{"headers":["Station","Journeys (millions)"],"rows":[["Central",12],["Riverside",5],["Hilltop",3]]},"pie":{"labels":["Single","Return","Season","Other"],"series":[["All stations, 2024",[40,30,25,5]]],"unit":"%"}},"phrases":["in total","accounted for","the combined figure","as for","the remaining"],"logic":["Read the scope: the pie is for all stations, not each station.","Overview: Central dominates journeys; single tickets are most common.","Body 1: table comparisons. Body 2: ticket shares. Never infer the ticket mix of a specific station."],"model":"The table compares the number of passenger journeys made at three railway stations in a city in 2024, while the pie chart illustrates the proportions of four ticket types used across the three stations in that year.\n\nOverall, Central was by far the busiest station, with more journeys than the other two stations combined. Single tickets were the most common type across the network, whereas tickets in the other category accounted for only a small share.\n\nCentral recorded 12 million passenger journeys, compared with 5 million at Riverside and 3 million at Hilltop. The total for the three stations was therefore 20 million, of which Central accounted for 60%. Riverside handled two million more journeys than Hilltop, the least busy station.\n\nTurning to the distribution of ticket types, single tickets made up 40% of the total, followed by return tickets at 30%. Season tickets accounted for a quarter of all tickets. Together, these three categories represented 95% of tickets, leaving just 5% in the other category.","origin":"Original training exercise"},{"id":"core1","cat":7,"title":"Introduction and paraphrasing","prompt":"Write one introduction. Include the subject, city, three modes, years and percentage unit. Avoid changing percentage into number.","kind":"line","data":{"labels":["2000","2005","2010","2015","2020"],"series":[["Car",[30,38,45,52,60]],["Train",[50,42,35,28,20]],["Bus",[20,20,20,20,20]]],"unit":"%"},"phrases":["illustrates","compares","the proportion of","between ... and"],"logic":["Keep the meaning of the question intact.","Identify what, where, when and units.","Do not try to paraphrase every word."],"model":"The line graph compares the percentages of commuters using three forms of transport in a city between 2000 and 2020.","origin":"Original foundation drill","mini":true,"source":"https://ieltsliz.com/improving-ielts-writing-task-1-introduction/"},{"id":"core2","cat":7,"title":"Overview and key features","prompt":"Write an overview of the two most important patterns. Do not list every figure.","kind":"bar","data":{"labels":["Books","Clothing","Electronics","Furniture"],"series":[["Country A",[120,240,380,200]],["Country B",[160,300,320,180]]],"unit":"$ per person"},"phrases":["overall","whereas","the highest expenditure","the lowest figure"],"logic":["Pick extremes and major contrasts.","Keep details for the body.","Check both countries before deciding the main pattern."],"model":"Overall, electronics attracted the highest spending in both countries, while spending on books was the lowest in both countries. Country A spent more on electronics and furniture, whereas Country B spent more on books and clothing.","origin":"Original foundation drill","mini":true,"source":"https://ieltsliz.com/writing-task-1-paragraphs/"},{"id":"core3","cat":7,"title":"Grouping body paragraphs","prompt":"Write a two-paragraph plan (not a report). Group the four categories logically and explain why.","kind":"bar","data":{"labels":["Books","Clothing","Electronics","Furniture"],"series":[["Country A",[120,240,380,200]],["Country B",[160,300,320,180]]],"unit":"$ per person"},"phrases":["turning to","the remaining categories","in contrast","respectively"],"logic":["Grouping is based on information rather than a fixed rule.","A different valid grouping is by which country spent more.","Compare like with like."],"model":"Body 1: electronics and clothing, because they were the two highest spending categories in both countries. Compare each category across countries.\nBody 2: books and furniture, the two lower spending categories. Show which country spent more and highlight the smaller gaps.","origin":"Original foundation drill","mini":true,"source":"https://ieltsliz.com/organising-information-in-bar-chart/"},{"id":"core4","cat":7,"title":"Data accuracy: from, to, by","prompt":"Housing rose from 30% to 40%. Write one sentence giving the starting and ending figures, one giving the percentage-point increase, and one giving the approximate relative increase.","kind":"pie","data":{"labels":["Housing","Food","Transport","Leisure","Other"],"series":[["2000",[30,30,15,10,15]],["2020",[40,20,20,15,5]]],"unit":"%"},"phrases":["rose from ... to","increased by","percentage points","approximately"],"logic":["To marks the endpoint; by marks a difference.","40 minus 30 equals 10 percentage points.","Relative growth is 10 divided by 30, about 33%."],"model":"Housing rose from 30% to 40%.\nThe housing share increased by 10 percentage points.\nRelative to its original share, it increased by approximately one third.","origin":"Original foundation drill","mini":true,"source":"https://ieltsliz.com/vocabulary-for-accurate-data/"},{"id":"core5","cat":7,"title":"Tense and future projections","prompt":"Write three sentences about Northfield: its actual 2020 population, its 2030 projection, and its projected change by 2040. Use the table units.","kind":"table","data":{"headers":["Town","2020 actual (000s)","2030 forecast (000s)","2040 forecast (000s)"],"rows":[["Northfield",120,150,180],["Westhaven",90,100,110],["Eastbrook",150,140,130]]},"phrases":["stood at","is expected to","is projected to","by 2040"],"logic":["The table figures are in thousands.","Actual figures take past tense here.","Projected values require forecast language."],"model":"Northfield had a population of 120,000 in 2020. It is expected to reach 150,000 in 2030. By 2040, its population is projected to have risen by 60,000 compared with 2020.","origin":"Original foundation drill","mini":true,"source":"https://ieltsliz.com/what-tense-to-use-in-ielts-writing-task-1/"},{"id":"core6","cat":7,"title":"Process grammar: active and passive","prompt":"Rewrite these two sentences in the passive: Workers sort the bottles by colour. A furnace melts the crushed glass. Then connect washing and crushing using a time clause.","kind":"process","data":{"stages":["Used bottles collected","Sorted by colour","Washed","Crushed","Melted in a furnace","Moulded into new bottles","Filled and delivered"],"cycle":false},"phrases":["are sorted","is melted","once ... have been","subsequently"],"logic":["Use be plus past participle for the passive.","Present tense describes a general process.","A time clause shows the sequence."],"model":"The bottles are sorted by colour. The crushed glass is melted in a furnace. Once the bottles have been washed, they are crushed.","origin":"Original foundation drill","mini":true,"source":"https://ieltsliz.com/practice-exercise-for-ielts-diagrams/"},{"id":"core7","cat":7,"title":"Error correction and comparison","prompt":"Correct these sentences using the graph: The number of car users increased of 30% to 60%. The percentage of trains were 20% in 2020. Bus use was remain stable.","kind":"line","data":{"labels":["2000","2005","2010","2015","2020"],"series":[["Car",[30,38,45,52,60]],["Train",[50,42,35,28,20]],["Bus",[20,20,20,20,20]]],"unit":"%"},"phrases":["proportion of","increased from","the percentage was","remained stable"],"logic":["Do not confuse a percentage with an absolute number.","Check prepositions, agreement and verb forms.","Name the measured population accurately."],"model":"The proportion of commuters using cars increased from 30% to 60%. The percentage of commuters travelling by train was 20% in 2020. Bus use remained stable.","origin":"Original foundation drill","mini":true,"source":"https://ieltsliz.com/ielts-writing-task-1-introduction/"},{"id":"core8","cat":7,"title":"Mixed charts: scope and overview","prompt":"Write an overview covering both visuals. Then explain why you cannot infer the proportion of single tickets at Central station.","kind":"tablepie","data":{"table":{"headers":["Station","Journeys (millions)"],"rows":[["Central",12],["Riverside",5],["Hilltop",3]]},"pie":{"labels":["Single","Return","Season","Other"],"series":[["All stations, 2024",[40,30,25,5]]],"unit":"%"}},"phrases":["while","across all stations","the largest share","the combined figure"],"logic":["Include a key feature from each visual.","Check the scope and denominator of the data.","Never invent a relationship the chart does not show."],"model":"Overall, Central was the busiest station, while single tickets were the most widely used ticket type across the three stations. The pie chart gives a combined distribution, so it does not reveal the ticket breakdown at Central alone.","origin":"Original foundation drill","mini":true,"source":"https://ieltsliz.com/ielts-writing-task-1-multiple-charts/"},{"id":"core9","cat":7,"title":"Transfer check: unfamiliar numerical chart","prompt":"Without looking at the sample, write an introduction and overview, then plan two body paragraphs. The table compares the percentages of households with internet access in four regions in 2010, 2015 and 2020. Include a major contrast and an exception, not every number.","kind":"table","data":{"headers":["Region","2010 (%)","2015 (%)","2020 (%)"],"rows":[["North",45,65,85],["South",55,70,90],["East",75,80,85],["West",60,58,62]]},"phrases":["the proportion of households","increased substantially","remained broadly stable","caught up with"],"logic":["Identify the measurement, time frame and categories.","Compare overall direction, largest increase and the exception.","Group the regions with sizeable increases; contrast the slower-growing regions."],"model":"The table compares the proportions of households with internet access in four regions between 2010 and 2020.\n\nOverall, access increased in all four regions over the period, particularly in the North, while the West saw little overall change. The South had the highest proportion by 2020.\n\nBody 1: North and South, both showing substantial increases. Body 2: East and West, with smaller overall changes; note the slight decline in the West before its recovery.","origin":"Original transfer drill","mini":true,"transfer":true,"source":"https://ieltsliz.com/organising-information-in-bar-chart/"},{"id":"core10","cat":7,"title":"Transfer check: unfamiliar process","prompt":"The diagram shows how tea leaves are processed and packaged. Without looking at the sample, write an introduction, an overview and a two-body-paragraph plan. Distinguish preparation from the later processing and packaging stages. Do not invent equipment or times.","kind":"process","data":{"stages":["Fresh leaves picked","Leaves spread out to wither","Leaves rolled","Rolled leaves oxidised","Leaves dried","Dried leaves sorted","Tea packed for sale"],"cycle":false},"phrases":["a linear process","begins with","ends with","once the leaves have been"],"logic":["Identify a linear rather than cyclical process.","State the first and final stages and the main transformation.","Group the seven stages into preparation and later processing; do not add unshown details."],"model":"The diagram illustrates how fresh tea leaves are processed and packaged for sale.\n\nOverall, the process consists of seven stages, beginning with the picking of fresh leaves and ending with packaging. The leaves undergo several treatments before the dried product is sorted.\n\nBody 1: picking, withering and rolling. Body 2: oxidation, drying, sorting and packaging.","origin":"Original transfer drill","mini":true,"transfer":true,"source":"https://ieltsliz.com/do-i-need-an-overview-for-an-ielts-diagram/"}];
  const SOURCES = [{"id":"s0","cat":0,"title":"Bar chart model answer","url":"https://ieltsliz.com/ielts-model-bar-chart-band-score-9/","tag":"Model"},{"id":"s1","cat":0,"title":"Bar chart over time","url":"https://ieltsliz.com/ielts-model-answer-bar-chart-october-2018/","tag":"Model"},{"id":"s2","cat":0,"title":"Bar chart: age groups","url":"https://ieltsliz.com/ielts-bar-chart-of-age-groups/","tag":"Model"},{"id":"s3","cat":0,"title":"Change over time","url":"https://ieltsliz.com/ielts-bar-chart-model-answer-2023/","tag":"Model + vocabulary"},{"id":"s4","cat":0,"title":"High-score bar chart","url":"https://ieltsliz.com/high-score-bar-chart/","tag":"Exercise + model"},{"id":"s5","cat":0,"title":"Introduction and overview","url":"https://ieltsliz.com/ielts-chart-practice-for-writing-task-1/","tag":"Skills"},{"id":"s6","cat":0,"title":"Bar chart sample answer","url":"https://ieltsliz.com/bar-chart-sample-answer/","tag":"Model"},{"id":"s7","cat":1,"title":"Line graph model answers","url":"https://ieltsliz.com/ielts-writing-task-1-line-graph-model-score-9/","tag":"Two models"},{"id":"s8","cat":1,"title":"Two line graphs","url":"https://ieltsliz.com/ielts-line-graph-sample-answer/","tag":"Exercise + model"},{"id":"s9","cat":1,"title":"Dairy products","url":"https://ieltsliz.com/ielts-line-graph-practice/","tag":"Vocabulary"},{"id":"s10","cat":1,"title":"Line graph writing guide","url":"https://ieltsliz.com/how-to-ielts-line-graph/","tag":"Skills"},{"id":"s11","cat":1,"title":"Improve introductions","url":"https://ieltsliz.com/improving-ielts-writing-task-1-introduction/","tag":"Skills"},{"id":"s12","cat":2,"title":"Pie chart model answer","url":"https://ieltsliz.com/ielts-pie-chart-task-1-model-score-9/","tag":"Model"},{"id":"s13","cat":3,"title":"Table model answers","url":"https://ieltsliz.com/ielts-table-band-9-model-answer/","tag":"Two models"},{"id":"s14","cat":3,"title":"Complex table","url":"https://ieltsliz.com/ielts-complex-table-2017/","tag":"Model"},{"id":"s15","cat":3,"title":"Future predictions","url":"https://ieltsliz.com/ielts-writing-task-1-future-prediction-model-answer/","tag":"Model"},{"id":"s16","cat":3,"title":"Spending on items","url":"https://ieltsliz.com/ielts-table-spending-on-items/","tag":"Exercise + model"},{"id":"s17","cat":4,"title":"Rainwater diagram","url":"https://ieltsliz.com/ielts-diagram/","tag":"Exercise + model"},{"id":"s18","cat":4,"title":"Diagram model answer","url":"https://ieltsliz.com/ielts-diagram-model-answer-score-9/","tag":"Model"},{"id":"s19","cat":4,"title":"Diagram organisation","url":"https://ieltsliz.com/ielts-diagram-paragraphs-and-organisation/","tag":"Skills"},{"id":"s20","cat":4,"title":"Life cycle diagram","url":"https://ieltsliz.com/ielts-writing-task-1-life-cycle-diagram/","tag":"Exercise + model"},{"id":"s21","cat":4,"title":"Diagram grammar","url":"https://ieltsliz.com/practice-exercise-for-ielts-diagrams/","tag":"Grammar"},{"id":"s22","cat":4,"title":"Water supply","url":"https://ieltsliz.com/ielts-water-supply-diagram-2015/","tag":"Model"},{"id":"s23","cat":4,"title":"Frog diagram overview","url":"https://ieltsliz.com/ielts-diagram-introduction-overview-paragraphs/","tag":"Exercise + model"},{"id":"s24","cat":5,"title":"Map model and vocabulary","url":"https://ieltsliz.com/ielts-map-model-answer/","tag":"Model"},{"id":"s25","cat":5,"title":"Map comparison","url":"https://ieltsliz.com/ielts-map-comparison/","tag":"Exercise"},{"id":"s26","cat":6,"title":"Bar chart and pie charts","url":"https://ieltsliz.com/dec-2016-ielts-writing-task-1-sample-answer/","tag":"Model"},{"id":"s27","cat":6,"title":"Line and bar chart","url":"https://ieltsliz.com/ielts-line-graph-and-bar-chart-model-answer-band-9/","tag":"Model"},{"id":"s28","cat":6,"title":"Table and single pie chart","url":"https://ieltsliz.com/ielts-writing-task-1-multiple-charts/","tag":"Model"},{"id":"s29","cat":6,"title":"Table and three pie charts","url":"https://ieltsliz.com/ielts-table-three-pie-charts-model/","tag":"Exercise + model"},{"id":"s30","cat":6,"title":"Pie and bar chart practice","url":"https://ieltsliz.com/ielts-charts-writing-task-1/","tag":"Exercise"},{"id":"s31","cat":7,"title":"Accurate data vocabulary","url":"https://ieltsliz.com/vocabulary-for-accurate-data/","tag":"Skills"},{"id":"s32","cat":7,"title":"Introduction errors","url":"https://ieltsliz.com/ielts-writing-task-1-introduction/","tag":"Skills"},{"id":"s33","cat":7,"title":"All practice charts","url":"https://ieltsliz.com/ielts-sample-chart-for-writing-task-1/","tag":"Chart collection"},{"id":"s34","cat":7,"title":"Task 1 lesson index","url":"https://ieltsliz.com/ielts-writing-task-1-lessons-and-tips/","tag":"Main source"},{"id":"foundation-source-1","cat":7,"title":"Preparation essentials","url":"https://ieltsliz.com/ielts-writing-task-1-preparation-tips/","tag":"Foundation lesson"},{"id":"foundation-source-2","cat":7,"title":"Structure and paragraphs","url":"https://ieltsliz.com/writing-task-1-paragraphs/","tag":"Foundation lesson"},{"id":"foundation-source-3","cat":7,"title":"Grammar and tenses","url":"https://ieltsliz.com/what-tense-to-use-in-ielts-writing-task-1/","tag":"Foundation lesson"},{"id":"foundation-source-4","cat":7,"title":"Grouping bar chart information","url":"https://ieltsliz.com/organising-information-in-bar-chart/","tag":"Foundation lesson"},{"id":"foundation-source-5","cat":7,"title":"Pie charts: step-by-step","url":"https://ieltsliz.com/how-to-ielts-pie-chart-lesson/","tag":"Foundation lesson"},{"id":"foundation-source-6","cat":7,"title":"Line graph vocabulary","url":"https://ieltsliz.com/ielts-line-graph-vocabulary/","tag":"Foundation lesson"},{"id":"foundation-source-7","cat":7,"title":"Overview or conclusion","url":"https://ieltsliz.com/ielts-tips-conclusion-or-overview-for-writing-task-1/","tag":"Foundation lesson"}];
  const DRILLS = [[["Higher figure","Country B ","spent more on"," clothing.","allocated more money to|had higher expenditure on","Both alternatives need an object: the category of spending."],["Comparison","Spending on books in Country B stood at $160, ","compared with"," $120 in Country A.","as opposed to|versus|in comparison with","Use a comparison phrase before the second figure."],["Contrast","Country A spent $380 on electronics, ","whereas"," Country B spent $320.","while|but","Use a conjunction to link two complete clauses."],["Highest figure","Electronics recorded ","the highest figure"," in both countries.","the largest amount of spending|the greatest expenditure|the highest expenditure","These noun phrases refer to money spent."],["Difference","There was ","a difference of"," $60 in electronics spending between the countries.","a gap of|a disparity of","The amount follows of."],["Lowest figure","Books ","had the lowest expenditure"," in both countries.","recorded the lowest spending|accounted for the least spending|received the least spending","Use a past-tense verb phrase."],["Membership trend","Membership among people aged 60 and over ","rose"," from 1,500 to 3,500.","increased|grew|climbed","From introduces the starting figure; to introduces the final figure."],["Ranking","Adults aged 18–59 ","remained"," the largest membership group throughout the period.","continued to be|were consistently","Do not add an extra verb after continued to be."],["Rephrase comparison","Country B spent ","$60 more on clothing than"," Country A.","$60 more on clothing compared with|an additional $60 on clothing compared with","Compare $300 with $240 while keeping the category clear."],["Rephrase ranking","Electronics ","were the category with the highest spending"," in Country A.","attracted the most spending|accounted for the largest expenditure","Change the whole verb phrase while retaining the subject."],["Contrast ranking","Country B spent ","more on clothing than"," Country A.","a greater amount on clothing than","Compare expenditure on the same category."],["Difference","Electronics spending in A was ","higher by $60 than"," that in B.","$60 higher than","Put the difference before the comparative adjective."]],[["Upward trend","Car use ","increased steadily"," from 30% to 60%.","rose steadily|grew steadily|climbed steadily","A past-tense verb plus an adverb describes the trend."],["Downward trend","The proportion of train users ","fell"," from 50% to 20%.","declined|decreased|dropped","All describe a downward change."],["Stability","Bus usage ","remained stable"," at 20%.","stayed constant|remained unchanged|held steady|stayed stable","Use at for the unchanged level."],["Noun structure","There was ","a steady increase"," in car use over the period.","a gradual rise|a steady rise|a gradual increase","After there was, use a noun phrase, not rose steadily."],["End point","Car use ","reached"," 60% in 2020.","stood at|hit|amounted to","Reached emphasises attaining a level; stood at reports the value."],["Overtaking","Car use ","overtook"," train use by 2010.","surpassed|exceeded","Use these transitive verbs directly before the object."],["Magnitude","The figure for train use fell ","by"," 30 percentage points.","a total of|by a total of","Percentage points measure the difference between two percentages."],["Overall contrast","Car use increased. ","By contrast",", train use declined.","In contrast|Conversely|On the other hand","A sentence linker introduces a contrasting observation."],["Verb → noun","Car use ","experienced a steady rise"," over the period.","saw a steady increase|rose steadily|increased steadily","A verb plus adverb can replace a verb plus noun phrase."],["Noun → verb","Train use ","showed a steady decline"," over the period.","declined steadily|fell steadily|decreased steadily","Use a past-tense verb and adverb."],["Peak","Demand ","reached a peak of"," 65 GWh in 2015.","peaked at|hit a high of","Use a peak only for a local or overall maximum in the specified period."],["Recovery","Demand ","fell back to"," 50 GWh in 2020.","dropped back to|declined to|decreased to","To introduces the endpoint."],["Forecast","Demand in the North ","is projected to reach"," 85 GWh in 2040.","is expected to reach|is forecast to reach|is predicted to reach","Do not present a projection as an observed fact."],["Change of direction","Demand ","fluctuated"," between 2010 and 2020.","varied|rose and then fell","Use the pattern shown, not a made-up continuous trend."]],[["Proportion","Housing ","accounted for"," 40% of household spending in 2020.","made up|constituted|represented","The category is the subject; the share follows the verb."],["Fraction","Food made up ","one fifth"," of household spending in 2020.","a fifth|20%|one-fifth","One fifth equals 20%; use of before the whole."],["Largest share","Housing represented ","the largest share"," of the 2020 budget.","the biggest proportion|the greatest proportion|the highest percentage","All identify the largest component."],["Smallest share","Other expenses ","made up the smallest share"," in 2020.","accounted for the smallest proportion|represented the lowest percentage|constituted the smallest share","Use a complete past-tense verb phrase."],["Equal proportions","Food and transport ","each accounted for"," 20% in 2020.","each made up|both represented|each represented","Each or both makes the equal shares clear."],["Combined share","Housing and food ","together represented"," 60% of spending in 2020.","combined accounted for|together accounted for|collectively made up|together made up","Together indicates the sum of both categories."],["Change in share","The proportion spent on housing ","rose"," by 10 percentage points.","increased|grew|climbed","30% to 40% is an increase of 10 percentage points."],["Relative size","In 2020, housing spending was ","twice as high as"," food spending as a share of the budget.","double|twice","40% is twice 20%; these alternatives compare the shares."],["Fraction","In 2020, housing made up ","two fifths"," of the budget.","40%|two-fifths","Two fifths is equivalent to 40%."],["Noun → verb","The share of food spending ","experienced a decrease"," between 2000 and 2020.","decreased|fell|declined","A simple past-tense verb is often clearer than a noun phrase."],["Static share","Rail ","accounted for"," 35% of journeys in City B.","made up|represented|constituted","These verbs describe shares."],["Difference in shares","Car use was higher in City A ","by 20 percentage points"," than in City B.","by a margin of 20 percentage points","45% minus 25% is a difference of 20 percentage points."]],[["Ranking","City B ","had the largest"," rail network, at 240 km.","possessed the largest|had the most extensive|recorded the longest|had the longest","Use a verb phrase followed by the noun rail network."],["Exact figure","Annual trips in City A ","stood at"," 420 million.","totalled|amounted to|numbered","Use a past-tense verb to report the total."],["Comparison","City C had 45 stations, ","compared with"," 90 in City A.","versus|as opposed to|in comparison with","The comparison phrase introduces the second value."],["Ratio","City B had ","twice the number of"," stations that City D had.","double the number of","Use number of with countable nouns."],["Forecast","Northfield’s population ","is expected to"," reach 180 by 2040.","is projected to|is forecast to|is predicted to","The present passive reports a future projection, not a certainty."],["Forecast decrease","Eastbrook’s population ","is projected to decline"," to 130 by 2040.","is expected to fall|is forecast to decrease|is predicted to drop","Use to for the predicted final figure."],["Respectively","Cities A and B had 90 and 120 stations, ","respectively",".","in that order","Respectively matches the two figures to the two cities in the same order."],["Contrast","City A had the most annual trips, ","although"," City B had the longer network.","even though|while|whereas","The conjunction contrasts two facts."],["Forecast structure","The forecast ","indicates that Northfield will reach"," a population of 180 by 2040.","suggests that Northfield will reach|projects that Northfield will reach","A that-clause can report a projection."],["Comparison structure","City A’s network ","was shorter than"," City B’s.","had a smaller total length than|was less extensive than","The subject is a network, so compare its length."],["Reference","The figure for South was higher than ","the corresponding figure"," for North.","the equivalent figure|the figure recorded","Refer to the same measurement."],["Scale","North had ","twice as many study spaces as"," West.","double the number of study spaces found in","800 is twice 400; use many with countable nouns."]],[["Sequence","The recycling process ","begins with"," the collection of used bottles.","starts with|commences with","Use a noun or -ing form after with."],["Stage count","The glass recycling process ","consists of"," seven stages.","comprises|involves|is made up of","Comprises does not take of in this construction."],["Passive voice","The bottles ","are then sorted"," by colour.","are subsequently sorted|are next sorted","The passive focuses on the material rather than the worker."],["Next stage","The bottles are washed. ","After this",", they are crushed.","Next|Following this|Subsequently|Afterwards","Use a linker followed by a comma."],["Time clause","Once the glass ","has been crushed",", it is melted in a furnace.","is crushed","Both passive forms can express a completed preceding step."],["Transformation","The molten glass ","is shaped into"," new bottles.","is moulded into|is formed into|is made into","Into introduces the resulting product."],["Life cycle","The adult butterfly ","emerges from"," the chrysalis.","comes out of|leaves","Natural processes often use the active voice."],["Final stage","The recycling process ","ends with"," the delivery of filled bottles.","finishes with|concludes with","A noun phrase follows with."],["Sequence clause","After the bottles have been washed, ","they are crushed",".","the bottles are crushed|they undergo crushing","The second clause describes what happens next."],["Active vs passive","A furnace ","melts the crushed glass",".","is used to melt the crushed glass","Both describe the same stage using different grammatical structures."],["Mechanism","Water ","flows into"," the storage tank.","enters|passes into","Use active voice for natural movement."],["Mechanism","Water ","is pumped to"," the roof collector.","is sent by a pump to|is pumped into","Use a passive structure for a mechanical action."],["Supply","Hot water ","is delivered to"," household taps.","is supplied to|is sent to","The passive describes what happens to the water."]],[["Replacement","The garden ","was replaced by"," a cafe.","was removed to make way for|was substituted with","Use past passive to describe a feature replaced by another."],["Location","The garden was ","located in"," the north-western corner in 2010.","situated in|positioned in|found in","In introduces the area containing the feature."],["Construction","A playground ","was built"," on the site of the former field.","was constructed|was installed|was developed","The past passive describes a new facility."],["Unchanged feature","The pond ","remained unchanged"," between 2010 and 2025.","stayed the same|was unchanged|remained the same","Use these expressions to describe a feature that did not change."],["Removal","The trees in the south-east ","were removed"," during redevelopment.","were cleared|were cut down","Use a passive verb; were cut down is appropriate for trees."],["Previous site","The cafe was built ","on the site of"," the former garden.","in place of|in the location previously occupied by","The expression connects the old and new features."],["Location relative to feature","The wooded area was ","to the south of"," the pond in 2010.","south of","Use of when referring to another feature, not an area of the map."],["Overall change","The park ","underwent significant changes"," between 2010 and 2025.","changed considerably|was substantially redeveloped|experienced major changes","These phrases summarise redevelopment at overview level."],["Replacement clause","The former field ","made way for"," a playground.","was replaced by|was removed to make way for","Use the active idiom or a passive clause."],["Unchanged location","The entrance ","stayed in the same location",".","remained in its original position|was not relocated|remained in the same place","These expressions emphasise no spatial change."],["Future plans","The storage room ","will be converted into"," a children’s area.","is to be converted into|is planned to become","Use future language for a proposal."],["Location","The reception desk ","will remain unchanged"," in its current position.","will stay|will remain","Avoid suggesting that a feature has moved."]],[["Introduction","The bar chart and pie chart ","show"," museum attendance and the age distribution of visitors.","illustrate|present information on|provide information about","The plural subject takes show, not shows."],["Trend","Museum attendance ","rose steadily"," from 60,000 to 100,000.","increased steadily|grew steadily|climbed steadily","Equal increases occurred between the reported years."],["Share","Visitors aged 18–39 ","accounted for"," 40% of all visitors in 2024.","made up|represented|constituted","Use a proportion verb for the pie chart."],["Switching visuals","Turning to the age profile, people aged 18–39 ","formed the largest group",".","made up the largest group|represented the largest age group|were the largest group","The sentence moves from attendance to visitor composition."],["Numerical increase","Attendance increased ","by"," 40,000 between 2020 and 2024.","a total of|by a total of","By reports the change; to reports the end value."],["Linking charts","The bar chart shows total attendance, ","while"," the pie chart breaks down visitors by age.","whereas|and","The conjunction connects the two visuals."],["Relative size","In 2024, the 18–39 group was ","twice the size of"," the under-18 group.","double the size of|twice as large as","40% is twice 20%; keep the comparison within the same year."],["Smallest group","People aged 60 and over ","represented the smallest group"," in 2024.","made up the smallest group|formed the smallest age group|accounted for the smallest share","Use group for people and share for a proportion."],["Noun → verb","The number of visitors ","experienced an increase of"," 40,000.","rose by|increased by|grew by","The change is expressed with by after a verb."],["Switching visuals","As for the age breakdown, the under-18 group ","made up"," 20% of visitors.","accounted for|represented|constituted","A topic transition helps separate the two visuals."],["Scope","Central ","accounted for"," 60% of all journeys.","represented|made up","12 million out of 20 million equals 60%."],["Switching visuals","","Turning to"," ticket types, single tickets were the most common.","As for|With regard to|Regarding","Signal the move from the table to the pie chart."]],[["Introduction","The chart ","illustrates"," changes in household spending.","shows|presents|provides information on","Choose a reporting verb appropriate to the visual."],["Overview","Overall, it is ","clear"," that car use increased.","apparent|evident","Use an adjective after it is."],["Approximation","The figure was ","approximately"," 50%.","around|about|roughly","Use approximation only when the figure is not exact."],["Contrast","The first figure rose, ","whereas"," the second declined.","while|but","Use a conjunction between clauses."],["Noun versus verb","There was ","a sharp fall"," in the number of visitors.","a steep decline|a sharp decline|a marked decrease","A noun phrase follows there was."],["Magnitude","The percentage rose ","considerably"," during the period.","significantly|substantially|markedly","An adverb modifies the verb rose."],["Data reporting","The number of visitors ","stood at"," 80,000 in 2022.","was|totalled|amounted to","Use an appropriate verb for the figure."],["Time period","The figures cover ","the period from 2000 to 2020",".","the years from 2000 to 2020|the 20-year period between 2000 and 2020","Use from … to or between … and."],["Nominalisation","The figure ","rose sharply"," over the period.","showed a sharp rise|experienced a sharp increase|increased sharply","A verb and adverb can be replaced by a verb and noun phrase."],["Concision","The two figures ","were the same",".","were equal|were identical|matched","Use a concise expression to show equality."],["Unit accuracy","The percentage rose ","from 30% to 40%"," over the period.","by 10 percentage points|by one third","The first alternative is an absolute percentage-point change; the second is relative growth."],["Agreement","The number of visitors ","was"," 80,000.","stood at|totalled","The subject is singular: the number."],["Avoid unsupported certainty","Demand ","is expected to"," rise in 2040.","is forecast to|is projected to|is predicted to","Forecast data requires appropriate language."],["Reporting numbers","There were ","about"," 2,000 visitors.","approximately|around|roughly","Use approximate language only when appropriate."]]];

  const COLORS = ['#355f56', '#76623e', '#49616d', '#626071', '#a0443e'];
  const STORE = 'ielts-writing-studio-v1';

  const hints = {
    imitate: 'Read the chart and model, then type the report manually. Notice each sentence’s purpose.',
    recall: 'Read the reference, hide it, then reconstruct the report in your own words.',
    guided: 'Use the paragraph plan and phrases. Keep the answer hidden until you finish.',
    independent: 'Write without model or language hints. Aim for at least 150 words in 20 minutes.'
  };

  const sourceGuides = [
    ['Identify the largest and smallest figures; check whether time changes are shown.', 'Group categories with similar values or trends.', 'Support key comparisons with accurate figures.'],
    ['Identify overall rises, falls and stable trends.', 'Group lines by similarity or contrast.', 'Select start/end values and important turning points.'],
    ['Find the largest and smallest shares.', 'Group similar or changing proportions.', 'Report percentage-point changes accurately.'],
    ['Read headings, units and dates first.', 'Select the major comparisons and exceptions.', 'Use forecast language only for projected values.'],
    ['Identify whether the diagram is linear or cyclical.', 'Summarise the main stages; describe details in order.', 'Use active or passive voice according to the process.'],
    ['Identify the major changes and unchanged features.', 'Group changes by area or type.', 'Use location language and accurate tenses.'],
    ['Identify key features in each visual.', 'Group information logically across or within visuals.', 'Check that the units and time periods are comparable.'],
    ['Identify the skill taught in this lesson.', 'Practise the relevant sentence or paragraph.', 'Review your mistakes and rewrite.']
  ];

  const review = [
    'I wrote an accurate introduction.',
    'I included a clear overview.',
    'I grouped information logically.',
    'I reported key data or stages accurately.',
    'I checked tense, articles and agreement.',
    'I wrote at least 150 words (full report).'
  ];

  let state;
  try { state = JSON.parse(localStorage.getItem(STORE) || '{}'); } catch { state = {}; }
  state = { drafts: {}, notes: {}, refs: {}, images: {}, checks: {}, logs: [], cat: 7, lib: 'original', mode: 'imitate', ...state };
  state.phrase = state.phrase || {};
  state.phraseIndex = state.phraseIndex || {};
  state.study = state.study || 'writing';

  let container = null;
  let current = null;
  let shown = true;
  let seconds = 1200;
  let interval = null;
  let bankOpen = false;

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const word = s => (String(s || '').trim().match(/\S+/g) || []).length;
  const datekey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const normPhrase = x => String(x).normalize('NFKC').toLowerCase().replace(/[’‘]/g, "'").replace(/[–—]/g, '-').trim().replace(/[.!?,;:]+$/g, '').replace(/\s+/g, ' ');
  const tokens = s => String(s || '').toLowerCase().match(/[a-z0-9]+(?:['’-][a-z0-9]+)*/g) || [];
  const el = id => (container ? container.querySelector('#' + id) : null);

  function lev(a, b) {
    const row = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      let prev = row[0];
      row[0] = i;
      for (let j = 1; j <= b.length; j++) {
        const old = row[j];
        row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
        prev = old;
      }
    }
    return row[b.length];
  }

  function save() {
    try {
      localStorage.setItem(STORE, JSON.stringify(state));
      if (el('wsSaveState')) el('wsSaveState').textContent = 'Saved locally';
    } catch {
      if (el('wsSaveState')) el('wsSaveState').textContent = 'Storage full — export a backup';
    }
  }

  function svg(s, w = 640, h = 300) {
    return `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Practice visual"><g font-family="Manrope,system-ui,sans-serif" fill="#26343c">${s}</g></svg>`;
  }

  function numeric(d, type) {
    const w = 640, h = 310, x = 62, y = 28, pw = 550, ph = 190;
    const max = Math.max(...d.series.flatMap(s => s[1]));
    const raw = max / 5, mag = 10 ** Math.floor(Math.log10(raw));
    const step = [1, 2, 2.5, 5, 10].map(n => n * mag).find(n => n >= raw) || raw;
    const top = Math.ceil(max / step) * step;
    let s = `<text x="12" y="15" font-size="12" fill="#53615f">${esc(d.unit)}</text>`;
    for (let v = 0; v <= top + 0.001; v += step) {
      const yy = y + ph - (v / top) * ph;
      s += `<line x1="${x}" x2="${x + pw}" y1="${yy}" y2="${yy}" stroke="#dfe3dc"/><text x="${x - 9}" y="${yy + 4}" font-size="11" fill="#53615f" text-anchor="end">${v}</text>`;
    }
    s += `<path d="M${x} ${y} V${y + ph} H${x + pw}" fill="none" stroke="#8a9791"/>`;
    const span = pw / d.labels.length;
    const years = d.labels.map(v => /^\d{4}\*?$/.test(String(v)) ? parseInt(v, 10) : NaN);
    const timeAxis = years.every(Number.isFinite) && years.at(-1) > years[0];
    const lineX = i => x + pw * (timeAxis ? (years[i] - years[0]) / (years.at(-1) - years[0]) : i / Math.max(1, d.labels.length - 1));
    d.labels.forEach((l, i) => {
      const xx = type === 'line' ? lineX(i) : x + span * (i + 0.5);
      s += `<text x="${xx}" y="${y + ph + 20}" text-anchor="middle" font-size="12" fill="#26343c">${esc(l)}</text>`;
    });
    d.series.forEach(([name, vals], j) => {
      const color = COLORS[j % COLORS.length];
      if (type === 'line') {
        const pts = vals.map((v, i) => [lineX(i), y + ph - (v / top) * ph]);
        const seg = (pp, dash = '') => `<polyline points="${pp.map(p => p.join(',')).join(' ')}" fill="none" stroke="${color}" stroke-width="3" ${dash}/>`;
        s += d.forecast === undefined ? seg(pts) : seg(pts.slice(0, d.forecast + 1)) + seg(pts.slice(d.forecast), 'stroke-dasharray="6 5"');
        pts.forEach(([a, b], i) => {
          s += `<circle cx="${a}" cy="${b}" r="4" fill="${color}"/><text x="${a}" y="${b - 8 - (j === 1 ? 3 : 0)}" text-anchor="middle" font-size="10" font-weight="700" fill="${color}">${vals[i]}</text>`;
        });
      } else {
        const bw = Math.min(36, (span * 0.78) / d.series.length);
        vals.forEach((v, i) => {
          const a = x + span * (i + 0.5) + (j - d.series.length / 2) * bw;
          const b = y + ph - (v / top) * ph;
          s += `<rect x="${a + 1}" y="${b}" width="${bw - 2}" height="${y + ph - b}" fill="${color}" rx="3"/><text x="${a + bw / 2}" y="${b - 5}" text-anchor="middle" font-size="10" fill="#26343c">${v}</text>`;
        });
      }
      const lx = 65 + j * 180;
      s += `<rect x="${lx}" y="272" width="12" height="12" rx="2" fill="${color}"/><text x="${lx + 18}" y="283" font-size="12">${esc(name)}</text>`;
    });
    return svg(s, w, h);
  }

  function pies(d) {
    let s = '';
    d.series.forEach(([name, vals], i) => {
      const cx = d.series.length === 1 ? 320 : 170 + i * 300, cy = 115, r = 79;
      let angle = -Math.PI / 2;
      s += `<text x="${cx}" y="18" text-anchor="middle" font-weight="700" font-size="15">${esc(name)}</text>`;
      vals.forEach((v, j) => {
        const end = angle + (v / 100) * 2 * Math.PI;
        const x1 = cx + r * Math.cos(angle), y1 = cy + r * Math.sin(angle);
        const x2 = cx + r * Math.cos(end), y2 = cy + r * Math.sin(end);
        const mid = (angle + end) / 2;
        s += `<path d="M${cx} ${cy} L${x1} ${y1} A${r} ${r} 0 ${v > 50 ? 1 : 0} 1 ${x2} ${y2} Z" fill="${COLORS[j % COLORS.length]}" stroke="#ffffff" stroke-width="2"/><text x="${cx + r * 0.67 * Math.cos(mid)}" y="${cy + r * 0.67 * Math.sin(mid) + 4}" fill="#ffffff" font-weight="700" font-size="11" text-anchor="middle">${v}%</text>`;
        angle = end;
      });
    });
    d.labels.forEach((l, j) => {
      const x = 35 + (j % 3) * 200, y = 225 + Math.floor(j / 3) * 24;
      s += `<rect x="${x}" y="${y}" width="12" height="12" fill="${COLORS[j % COLORS.length]}" rx="2"/><text x="${x + 18}" y="${y + 11}" font-size="12">${esc(l)}</text>`;
    });
    return svg(s, 640, 280);
  }

  function processDiagram(d) {
    let s = '';
    const n = d.stages.length;
    d.stages.forEach((t, i) => {
      const x = 135, y = 12 + i * 64;
      s += `<rect x="${x}" y="${y}" width="370" height="43" rx="9" fill="${i % 2 ? '#edf2ee' : '#f5f1e8'}" stroke="#c8d0c7"/><circle cx="${x + 22}" cy="${y + 21.5}" r="13" fill="#355f56"/><text x="${x + 22}" y="${y + 26}" font-size="12" text-anchor="middle" fill="#ffffff">${i + 1}</text><text x="${x + 190}" y="${y + 26}" text-anchor="middle" font-size="14">${esc(t)}</text>`;
      if (i < n - 1) s += `<path d="M320 ${y + 43} v18 m-5 -6 5 6 5 -6" fill="none" stroke="#355f56" stroke-width="2"/>`;
    });
    if (d.cycle) s += `<path d="M505 ${12 + (n - 1) * 64 + 21} H570 V33 H508 l6 -5 m-6 5 6 5" stroke="#76623e" stroke-width="2" fill="none"/><text x="585" y="120" font-size="11" fill="#76623e" transform="rotate(90 585 120)">cycle repeats</text>`;
    return svg(s, 640, n * 64 + 4);
  }

  function mapDiagram() {
    let s = '';
    [2010, 2025].forEach((yr, i) => {
      const x = 18 + 320 * i;
      s += `<text x="${x + 142}" y="20" font-size="15" text-anchor="middle" font-weight="700">${yr}</text><rect x="${x}" y="35" width="284" height="230" rx="8" fill="#edf2ee" stroke="#a6b5a5"/><path d="M${x + 142} 35 V265" stroke="#b5b2a8" stroke-width="21"/><text x="${x + 142}" y="282" text-anchor="middle" font-size="11">Entrance</text>`;
      const boxes = i
        ? [['Cafe', 20, 55, '#f5e6d3'], ['Playground', 20, 150, '#f5f1e8'], ['Pond', 165, 55, '#e2ecee'], ['Sports court', 165, 150, '#e8e7ef']]
        : [['Garden', 20, 55, '#dce8dc'], ['Open field', 20, 150, '#e8efe4'], ['Pond', 165, 55, '#e2ecee'], ['Wooded area', 165, 150, '#cfe0d0']];
      boxes.forEach(([t, xx, yy, c]) => {
        s += `<rect x="${x + xx}" y="${yy}" width="100" height="83" rx="8" fill="${c}" stroke="#798c82"/><text x="${x + xx + 50}" y="${yy + 46}" font-size="12" text-anchor="middle">${t}</text>`;
      });
    });
    return svg(s, 640, 300);
  }

  function floorPlan() {
    let s = '';
    ['Current', 'Proposed'].forEach((t, i) => {
      const x = 16 + i * 318;
      s += `<text x="${x + 142}" y="20" text-anchor="middle" font-weight="700">${t}</text><rect x="${x}" y="35" width="284" height="230" fill="#fafaf7" stroke="#53615f" stroke-width="2"/>`;
      const room = (xx, yy, w, h, label, color) => `<rect x="${x + xx}" y="${yy}" width="${w}" height="${h}" fill="${color}" stroke="#798c82"/><text x="${x + xx + w / 2}" y="${yy + h / 2 + 4}" text-anchor="middle" font-size="12">${label}</text>`;
      s += i
        ? room(0, 35, 284, 110, 'Extended reading area', '#edf2ee')
        : room(0, 35, 142, 110, 'Bookshelves', '#eceee9') + room(142, 35, 142, 110, 'Reading area', '#edf2ee');
      s += room(0, 145, 105, 120, i ? 'Children’s area' : 'Storage', '#f5f1e8')
        + room(179, 145, 105, 120, i ? 'Computer room' : 'Children’s area', '#e2ecee')
        + room(108, 185, 68, 35, 'Reception', '#ebe9f0')
        + `<path d="M${x + 125} 265 h34" stroke="#ffffff" stroke-width="5"/><text x="${x + 142}" y="283" text-anchor="middle" font-size="11">Entrance</text>`;
    });
    return svg(s, 640, 300);
  }

  function heater() {
    return svg(`<defs><marker id="wsArrowH" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#355f56"/></marker><marker id="wsArrowR" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#a0443e"/></marker></defs><circle cx="515" cy="35" r="22" fill="#e5cfa0"/><text x="515" y="70" text-anchor="middle" font-size="12">Sunlight</text><rect x="265" y="35" width="180" height="67" rx="8" fill="#edf2ee" stroke="#355f56"/><text x="355" y="63" text-anchor="middle" font-weight="700">Roof collector</text><text x="355" y="82" text-anchor="middle" font-size="12">Water absorbs heat</text><path d="M488 42 L449 55" stroke="#b89b64" stroke-width="3" stroke-dasharray="4 3"/><rect x="242" y="195" width="215" height="100" rx="15" fill="#eef2f4" stroke="#49616d"/><text x="349" y="238" text-anchor="middle" font-weight="700">Storage tank</text><text x="349" y="257" text-anchor="middle" font-size="12">Heated water stored</text><path d="M242 245 H185 V68 H264" fill="none" stroke="#355f56" stroke-width="3" marker-end="url(#wsArrowH)"/><circle cx="185" cy="155" r="21" fill="#ffffff" stroke="#355f56"/><text x="185" y="159" text-anchor="middle" font-size="11">Pump</text><path d="M445 80 H480 V210 H456" fill="none" stroke="#a0443e" stroke-width="3" marker-end="url(#wsArrowR)"/><text x="488" y="145" font-size="11">Return</text><path d="M22 277 H242" stroke="#355f56" stroke-width="3" marker-end="url(#wsArrowH)"/><text x="22" y="266" font-size="12">Cold water in</text><path d="M457 267 H613" stroke="#a0443e" stroke-width="3" marker-end="url(#wsArrowR)"/><text x="493" y="256" font-size="12">Hot water to taps</text>`, 640, 315);
  }

  function visual(e) {
    const d = e.data;
    switch (e.kind) {
      case 'bar':
      case 'line': return numeric(d, e.kind);
      case 'pie': return pies(d);
      case 'table': return `<table><thead><tr>${d.headers.map(x => `<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${d.rows.map(r => `<tr>${r.map(x => `<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
      case 'process': return d.mechanism ? heater() : processDiagram(d);
      case 'map': return mapDiagram();
      case 'floor': return floorPlan();
      case 'tablepie': return visual({ kind: 'table', data: d.table }) + '<hr style="border:0;border-top:1px solid var(--border);margin:14px 0">' + pies(d.pie);
      case 'mixed': return numeric(d.bar, 'bar') + '<hr style="border:0;border-top:1px solid var(--border);margin:14px 0">' + pies(d.pie);
      default: return '';
    }
  }

  function list() {
    return (state.lib === 'original' ? EX : SOURCES).filter(e => e.cat === state.cat);
  }

  function stats() {
    const dates = new Set(state.logs.map(x => x.day));
    const d = new Date();
    let n = 0;
    if (!dates.has(datekey(d))) d.setDate(d.getDate() - 1);
    while (dates.has(datekey(d))) { n++; d.setDate(d.getDate() - 1); }
    if (el('wsStreak')) el('wsStreak').textContent = n;
    if (el('wsTotal')) el('wsTotal').textContent = state.logs.length;
    if (el('wsTyped')) el('wsTyped').textContent = state.logs.reduce((a, b) => a + b.words, 0);
    let h = '', count = 0;
    for (let i = 6; i >= 0; i--) {
      const x = new Date();
      x.setDate(x.getDate() - i);
      const done = dates.has(datekey(x));
      count += done ? 1 : 0;
      h += `<div class="ws-day ${done ? 'done' : ''}" title="${datekey(x)}">${x.toLocaleDateString('en', { weekday: 'short' }).slice(0, 2)}</div>`;
    }
    if (el('wsDays')) el('wsDays').innerHTML = h;
    if (el('wsWeekbar')) el('wsWeekbar').style.width = (count / 7) * 100 + '%';
    if (el('wsWeektext')) el('wsWeektext').textContent = `${count}/7 active days`;
  }

  function renderNav() {
    const navEl = el('wsNav');
    if (!navEl) return;
    navEl.innerHTML = [...CATS, 'General skills'].map((c, i) =>
      `<button type="button" data-wscat="${i}" class="${state.cat === i ? 'active' : ''}">${esc(c)} <span class="ws-tiny">${(state.lib === 'original' ? EX : SOURCES).filter(e => e.cat === i).length}</span></button>`
    ).join('');
    navEl.querySelectorAll('button').forEach(b => {
      b.onclick = () => {
        state.cat = +b.dataset.wscat;
        state.lib = 'original';
        state.selected = null;
        renderCurrent();
      };
    });
    if (el('wsCategory')) el('wsCategory').textContent = [...CATS, 'General skills'][state.cat];
    container.querySelectorAll('[data-wslib]').forEach(b => b.classList.toggle('active', b.dataset.wslib === state.lib));
    const items = list();
    const listEl = el('wsLessonlist');
    if (listEl) {
      listEl.innerHTML = items.map(e =>
        `<option value="${esc(e.id)}" ${e.id === current?.id ? 'selected' : ''}>${e.mini ? String(items.indexOf(e) + 1).padStart(2, '0') + ' · ' : ''}${esc(e.title)}${state.logs.some(l => l.id === e.id) ? ' · ✓' : ''}</option>`
      ).join('');
      listEl.onchange = () => {
        state.selected = listEl.value;
        if (EX.find(e => e.id === state.selected)?.transfer) state.mode = 'independent';
        renderCurrent();
      };
    }
  }

  function count() {
    const draftEl = el('wsDraft');
    const countEl = el('wsCount');
    if (!draftEl || !countEl) return;
    const n = word(draftEl.value);
    countEl.textContent = current?.mini ? n + ' words · skill drill' : n + ' words · ' + (n >= 150 ? '150+ reached' : (150 - n) + ' to 150');
  }

  function timerText() {
    const t = String(Math.floor(seconds / 60)).padStart(2, '0') + ':' + String(seconds % 60).padStart(2, '0');
    if (el('wsTimer')) el('wsTimer').textContent = seconds === 0 ? 'Time up' : (interval ? 'Pause ' : 'Start ') + t;
  }

  function resetTimer() {
    clearInterval(interval);
    interval = null;
    seconds = 1200;
    timerText();
  }

  function chartRender() {
    const e = current;
    const chartEl = el('wsChart');
    if (!chartEl || !e) return;
    if (state.lib === 'original') {
      chartEl.innerHTML = visual(e);
      return;
    }
    const im = state.images[e.id];
    chartEl.innerHTML = `<div class="ws-sourcebox"><strong>Original IELTS Liz lesson</strong><br><a href="${esc(e.url)}" target="_blank" rel="noopener">Open chart and model / lesson ↗</a><br><small class="ws-muted">Keep the source open in another window for imitation practice.</small></div>${im ? `<img class="ws-sourceimg" alt="Your uploaded reference chart" src="${esc(im)}">` : ''}`;
  }

  function modeRender() {
    if (el('wsModeSelect')) el('wsModeSelect').value = state.mode;
    el('wsLogicDetails')?.classList.toggle('hidden', state.mode === 'independent');
    if (el('wsLogicDetails')) el('wsLogicDetails').open = state.mode === 'guided';
    if (el('wsModehint')) {
      el('wsModehint').textContent = current?.mini
        ? ({ imitate: 'Read the sample and type your own version. This is a short skill drill, not a full report.', recall: 'Hide the sample and reconstruct the response.', guided: 'Use the hints to answer the focused question.', independent: 'Answer this focused question without hints. No 150-word minimum.' }[state.mode])
        : hints[state.mode];
    }
    el('wsLogicPanel')?.classList.toggle('hidden', state.mode === 'independent');
    el('wsModelArea')?.classList.toggle('hidden', !shown);
    el('wsModelHidden')?.classList.toggle('hidden', shown);
    if (el('wsToggleModel')) el('wsToggleModel').textContent = shown ? 'Hide model' : 'Show model';
  }

  function phraseState() { return state.phrase[state.cat] || (state.phrase[state.cat] = {}); }
  function drillItems() { return DRILLS[state.cat] || DRILLS[7]; }
  function drillIndex() { return Math.max(0, Math.min(drillItems().length - 1, Number(state.phraseIndex[state.cat]) || 0)); }
  function drillEntry(i) { const a = phraseState(); return a[i] || (a[i] = { text: '', status: '' }); }

  function selectDrill(i) {
    state.phraseIndex[state.cat] = i;
    save();
    renderDrills();
  }

  function renderDrills() {
    const items = drillItems(), i = drillIndex(), d = items[i], entry = drillEntry(i), entries = phraseState();
    const checked = items.filter((_, j) => entries[j]?.status).length;
    const matched = items.filter((_, j) => entries[j]?.status === 'match').length;
    if (el('wsDrillTitle')) el('wsDrillTitle').textContent = [...CATS, 'General skills'][state.cat];
    if (el('wsDrillProgress')) el('wsDrillProgress').textContent = `${checked}/${items.length} reviewed · ${matched} matched`;
    if (el('wsDrillBar')) el('wsDrillBar').style.width = (100 * checked) / items.length + '%';
    const idxEl = el('wsDrillIndex');
    if (idxEl) {
      idxEl.innerHTML = items.map((_, j) =>
        `<button type="button" data-drill="${j}" class="${entries[j]?.status === 'match' ? 'matched' : entries[j]?.status ? 'reviewed' : ''} ${i === j ? 'active' : ''}" aria-label="Question ${j + 1}">${j + 1}</button>`
      ).join('');
      idxEl.querySelectorAll('button').forEach(b => { b.onclick = () => selectDrill(+b.dataset.drill); });
    }
    const [skill, pre, cue, post, alts, note] = d;
    const accepted = alts.split('|');
    const qEl = el('wsDrillQuestion');
    if (qEl) {
      qEl.innerHTML = `
        <div class="ws-label">Question ${i + 1} of ${items.length} · ${esc(skill)}</div>
        <div class="ws-sentence">${esc(pre)}<strong style="color:var(--primary)">${esc(cue)}</strong>${esc(post)}</div>
        <label for="wsDrillInput" class="ws-muted">Rewrite the highlighted phrase</label>
        <div class="ws-sentence" style="background:var(--bg)">${esc(pre)}<span class="ws-blank">________</span>${esc(post)}</div>
        <form id="wsDrillForm">
          <input id="wsDrillInput" class="input" style="margin:8px 0;font-size:15px" autocomplete="off" spellcheck="false" placeholder="Type a different phrase…" value="${esc(entry.text)}">
          <div class="ws-actionrow">
            <button class="btn btn-p btn-sm" type="submit">Check answer</button>
            <button class="btn btn-s btn-sm" type="button" id="wsDrillHint">Show hint</button>
            <button class="btn btn-ghost btn-sm" type="button" id="wsDrillReveal">Reveal alternatives</button>
          </div>
        </form>
        <div id="wsDrillHintText" class="ws-note hidden"></div>
        <div id="wsDrillFeedback" role="status" class="hidden ws-phrase-result"></div>
      `;
    }
    const input = el('wsDrillInput');
    if (input) {
      input.oninput = () => {
        entry.text = input.value;
        entry.status = '';
        el('wsDrillFeedback')?.classList.add('hidden');
        idxEl?.children[i]?.classList.remove('matched', 'reviewed');
        const c = items.filter((_, j) => entries[j]?.status).length;
        const m = items.filter((_, j) => entries[j]?.status === 'match').length;
        if (el('wsDrillProgress')) el('wsDrillProgress').textContent = `${c}/${items.length} reviewed · ${m} matched`;
        if (el('wsDrillBar')) el('wsDrillBar').style.width = (100 * c) / items.length + '%';
        save();
      };
    }
    function showFeedback() {
      if (!entry.status) return;
      const fb = el('wsDrillFeedback');
      if (!fb) return;
      const good = entry.status === 'match', revealed = entry.status === 'reveal', same = entry.status === 'same';
      const statusText = good
        ? 'Correct — a recognised alternative.'
        : revealed
          ? 'Study these alternatives, then try again from memory.'
          : same
            ? 'This repeats the original expression. Try one of the alternatives below.'
            : 'Not in the answer bank — review meaning and grammar.';
      fb.className = 'ws-phrase-result ' + (good ? 'good' : revealed ? 'neutral' : '');
      fb.innerHTML = `
        <div class="ws-fb-status">${statusText}</div>
        ${entry.text.trim() ? `<div class="ws-fb-row"><span class="ws-fb-tag">Your sentence</span><span>${esc(pre)}<mark class="ws-fb-mark">${esc(entry.text)}</mark>${esc(post)}</span></div>` : ''}
        <div class="ws-fb-row">
          <span class="ws-fb-tag">Suggested alternatives (click to try)</span>
          <div class="ws-alt-chips">${accepted.map(a => `<button type="button" class="ws-alt-chip" data-use-alt="${esc(a)}">${esc(a)}</button>`).join('')}</div>
        </div>
        <div class="ws-fb-row"><span class="ws-fb-tag">Example</span><span>${esc(pre)}<span class="ws-fb-highlight">${esc(accepted[0])}</span>${esc(post)}</span></div>
        <div class="ws-fb-row"><span class="ws-fb-tag">Grammar</span><span>${esc(note)}</span></div>
      `;
      fb.querySelectorAll('[data-use-alt]').forEach(chip => {
        chip.onclick = () => {
          const val = chip.getAttribute('data-use-alt') || '';
          if (input) {
            input.value = val;
            entry.text = val;
            entry.status = '';
            save();
            input.focus();
          }
        };
      });
    }
    const form = el('wsDrillForm');
    if (form) {
      form.onsubmit = e => {
        e.preventDefault();
        const v = normPhrase(input.value);
        if (!v) { input.focus(); return; }
        entry.text = input.value;
        entry.status = v === normPhrase(cue) ? 'same' : accepted.some(x => normPhrase(x) === v) ? 'match' : 'review';
        save();
        renderDrills();
        el('wsDrillInput')?.focus();
      };
    }
    if (el('wsDrillHint')) {
      el('wsDrillHint').onclick = () => {
        const first = accepted[0].split(' ')[0];
        if (el('wsDrillHintText')) {
          el('wsDrillHintText').textContent = `One possible answer begins with “${first}”. ${note}`;
          el('wsDrillHintText').classList.remove('hidden');
        }
      };
    }
    if (el('wsDrillReveal')) {
      el('wsDrillReveal').onclick = () => { entry.status = 'reveal'; save(); renderDrills(); };
    }
    showFeedback();
    if (el('wsDrillPrev')) el('wsDrillPrev').disabled = i === 0;
    if (el('wsDrillNext')) el('wsDrillNext').disabled = i === items.length - 1;
    if (el('wsDrillLogMessage')) el('wsDrillLogMessage').textContent = '';
    if (el('wsPhraseBank')) {
      el('wsPhraseBank').innerHTML = items.map(([sk, _, c, __, a]) => `<div class="ws-bank-group"><div class="ws-muted">${esc(sk)}</div><div class="ws-bank-cue">${esc(c)}</div><div class="ws-bank-alts">${a.split('|').map(esc).join(' · ')}</div></div>`).join('');
      el('wsPhraseBank').classList.toggle('hidden', !bankOpen);
    }
    if (el('wsBankToggle')) el('wsBankToggle').textContent = bankOpen ? 'Hide phrase bank' : 'Show phrase bank';
    const examples = EX.filter(x => x.cat === state.cat);
    let ex = examples[0];
    if (state.cat === 0 && (i === 6 || i === 7)) ex = examples[1];
    if (state.cat === 3 && (i === 4 || i === 5 || i === 8)) ex = examples[1];
    if (state.cat === 4 && i === 6) ex = examples[1];
    if (i >= 10) {
      if (el('wsDrillChartTitle')) el('wsDrillChartTitle').textContent = 'Sentence context';
      if (el('wsDrillChart')) el('wsDrillChart').innerHTML = '<p class="ws-muted">Use the figures and meaning given in the sentence. Return to writing practice to study the complete chart.</p>';
    } else {
      if (el('wsDrillChartTitle')) el('wsDrillChartTitle').textContent = state.cat === 7 ? 'General sentence skills' : ex?.title || 'Sentence context';
      if (el('wsDrillChart')) el('wsDrillChart').innerHTML = state.cat === 7 ? '<p class="ws-muted">These drills apply across Task 1 formats.</p>' : ex ? visual(ex) : '';
    }
    if (el('wsGoWriting')) {
      el('wsGoWriting').onclick = () => {
        state.study = 'writing';
        if (ex) { state.lib = 'original'; state.selected = ex.id; }
        save();
        renderCurrent();
        el('wsDraft')?.focus();
      };
    }
  }

  function renderStudy() {
    container.querySelectorAll('[data-wsstudy]').forEach(b => b.classList.toggle('active', b.dataset.wsstudy === state.study));
    el('wsWritingWorkspace')?.classList.toggle('hidden', state.study === 'phrase');
    el('wsFoundationIntro')?.classList.toggle('hidden', state.cat !== 7 || state.study === 'phrase');
    el('wsPhraseWorkspace')?.classList.toggle('hidden', state.study !== 'phrase');
    if (state.study === 'phrase') renderDrills();
  }

  function renderCurrent() {
    let l = list();
    if (!l.length) { state.lib = 'source'; l = list(); }
    current = l.find(e => e.id === state.selected) || l[0];
    state.selected = current.id;
    shown = state.mode === 'imitate';
    resetTimer();
    renderNav();
    const src = state.lib === 'source', e = current, example = src ? (EX.find(x => x.cat === e.cat) || EX[0]) : e;
    if (el('wsOrigin')) el('wsOrigin').textContent = src ? 'IELTS Liz · ' + e.tag : 'Original practice · fictional data where applicable';
    if (el('wsLessonTitle')) el('wsLessonTitle').textContent = e.title;
    if (el('wsPrompt')) el('wsPrompt').textContent = src ? 'Read the original question and chart, then return here to practise.' : e.mini ? e.prompt : e.prompt + ' Summarise the information by selecting and reporting the main features, and make comparisons where relevant.';
    if (el('wsChartNote')) el('wsChartNote').textContent = src ? 'Original material is hosted by IELTS Liz. A local image is optional.' : 'Training visual created for this app; not an official IELTS question.';
    el('wsSourceTools')?.classList.toggle('hidden', !src);
    el('wsSourceTools')?.parentElement?.classList.toggle('hidden', !src);
    el('wsSourceRef')?.classList.toggle('hidden', !src);
    if (el('wsModelHeading')) el('wsModelHeading').textContent = src ? 'Your added reference' : e.mini ? 'Sample response' : 'Original model report';
    if (el('wsReference')) el('wsReference').value = state.refs[e.id] || '';
    if (el('wsModelText')) el('wsModelText').textContent = src ? '' : e.model;
    if (el('wsDraft')) el('wsDraft').value = state.drafts[e.id] || '';
    if (el('wsNotes')) el('wsNotes').value = state.notes[e.id] || '';
    if (el('wsLogic')) el('wsLogic').innerHTML = (src ? sourceGuides[e.cat] : example.logic).map(t => `<li>${esc(t)}</li>`).join('');
    if (el('wsPhraseNote')) el('wsPhraseNote').textContent = src ? 'Original category-level suggestions, not quotations from Liz. Adapt to the lesson.' : 'Click an expression to copy it. Adapt it to your chart.';
    const phrasesEl = el('wsPhrases');
    if (phrasesEl) {
      phrasesEl.innerHTML = example.phrases.map(t => `<button type="button">${esc(t)}</button>`).join('');
      phrasesEl.querySelectorAll('button').forEach(b => {
        b.onclick = async () => {
          try {
            await navigator.clipboard.writeText(b.textContent);
            const old = b.textContent;
            b.textContent = 'Copied ✓';
            setTimeout(() => { b.textContent = old; }, 800);
          } catch { prompt('Copy expression:', b.textContent); }
        };
      });
    }
    const checksEl = el('wsChecks');
    if (checksEl) {
      checksEl.innerHTML = (e.mini ? ['I answered the specific instruction.', 'I checked meaning and factual accuracy.', 'I compared my answer with the sample.', 'I rewrote any incorrect sentence.'] : review).map((t, i) =>
        `<label><input type="checkbox" data-check="${i}" ${(state.checks[e.id] || [])[i] ? 'checked' : ''}>${esc(t)}</label>`
      ).join('');
      checksEl.querySelectorAll('input').forEach(b => {
        b.onchange = () => {
          const c = state.checks[e.id] || [];
          c[+b.dataset.check] = b.checked;
          state.checks[e.id] = c;
          save();
        };
      });
    }
    chartRender();
    if (e.mini && el('wsChartNote')) {
      el('wsChartNote').innerHTML = 'Original exercise · Related IELTS Liz lesson: <a target="_blank" rel="noopener" href="' + esc(e.source) + '">Read the technique ↗</a>';
    }
    modeRender();
    count();
    el('wsFeedback')?.classList.add('hidden');
    el('wsAiPanel')?.classList.add('hidden');
    save();
    stats();
    renderStudy();
  }

  function render(target) {
    container = target;
    if (!container) return;
    clearInterval(interval);
    interval = null;

    container.innerHTML = `
      <div class="ws-shell">
        <div class="ws-top-strip">
          <div class="ws-top-stats">
            <div class="ws-top-stat"><b id="wsStreak">0</b><small>Day streak</small></div>
            <div class="ws-top-stat"><b id="wsTotal">0</b><small>Sessions</small></div>
            <div class="ws-top-stat"><b id="wsTyped">0</b><small>Words logged</small></div>
          </div>
          <button type="button" class="btn btn-s btn-sm" id="wsExport">Export writing progress</button>
        </div>

        <div class="ws-layout">
          <aside class="ws-sidebar">
            <div class="ws-panel">
              <div class="ws-label">Your curriculum</div>
              <p class="ws-muted" style="font-size:12px">Start with General skills, then practise each visual type.</p>
              <div class="ws-nav" id="wsNav"></div>
            </div>
            <div class="ws-panel">
              <h3 style="font-size:14px;margin-bottom:2px">Daily habit</h3>
              <small class="ws-muted">One focused session a day.</small>
              <div class="ws-daygrid" id="wsDays"></div>
              <div class="ws-bar"><div id="wsWeekbar"></div></div>
              <small class="ws-muted" id="wsWeektext"></small>
            </div>
          </aside>

          <main>
            <div class="ws-label">Practice workspace</div>
            <h2 id="wsCategory" style="font-size:20px;margin-bottom:6px"></h2>

            <div class="ws-study-tabs" id="wsStudyTabs">
              <button type="button" data-wsstudy="writing">Writing practice</button>
              <button type="button" data-wsstudy="phrase">Phrase practice</button>
            </div>

            <div class="hidden" id="wsPhraseWorkspace">
              <div class="ws-phrase-layout">
                <div class="ws-stack">
                  <section class="ws-panel">
                    <div class="ws-label">Active vocabulary · Type it yourself</div>
                    <div class="ws-toolbar">
                      <h3 id="wsDrillTitle" style="font-size:17px"></h3>
                      <span style="color:var(--success);font-weight:700;font-size:13px" id="wsDrillProgress"></span>
                    </div>
                    <p class="ws-muted" style="margin-bottom:10px">Replace the highlighted expression with a different natural phrase. Keep the meaning, tense and surrounding grammar correct.</p>
                    <div class="ws-bar"><div id="wsDrillBar"></div></div>
                    <div class="ws-drill-index" id="wsDrillIndex"></div>
                    <div class="ws-drill-card" id="wsDrillQuestion"></div>
                    <div class="ws-actionrow" style="margin-top:12px">
                      <button type="button" class="btn btn-s btn-sm" id="wsDrillPrev">← Previous</button>
                      <button type="button" class="btn btn-s btn-sm" id="wsDrillNext">Next →</button>
                      <button type="button" class="btn btn-ghost btn-sm" id="wsDrillReset">Reset category</button>
                      <button type="button" class="btn btn-p btn-sm" id="wsDrillLog">Log phrase session</button>
                    </div>
                    <div class="ws-muted" id="wsDrillLogMessage" role="status" style="margin-top:8px"></div>
                  </section>
                  <section class="ws-panel">
                    <div class="ws-toolbar">
                      <div>
                        <div class="ws-label">Visual context</div>
                        <h3 id="wsDrillChartTitle" style="font-size:15px"></h3>
                      </div>
                      <button type="button" class="btn btn-s btn-sm" id="wsGoWriting">Practise model answer →</button>
                    </div>
                    <div class="ws-chart ws-drill-chart" id="wsDrillChart"></div>
                    <small class="ws-muted">Original training visual. Some drills use a second lesson in this category.</small>
                  </section>
                </div>
                <aside class="ws-stack">
                  <section class="ws-panel">
                    <div class="ws-toolbar">
                      <div>
                        <div class="ws-label">Expression library</div>
                        <h3 style="font-size:15px">Synonyms &amp; alternatives</h3>
                      </div>
                      <button type="button" class="btn btn-s btn-sm" id="wsBankToggle">Show phrase bank</button>
                    </div>
                    <p class="ws-muted">Try recalling a phrase before opening the bank. Alternatives are contextual, not universally interchangeable.</p>
                    <div class="hidden" id="wsPhraseBank"></div>
                  </section>
                  <section class="ws-panel">
                    <div class="ws-label">Learning strategy</div>
                    <h3 style="font-size:15px">From phrase to full report</h3>
                    <ol class="ws-guide">
                      <li>Read the original sentence aloud.</li>
                      <li>Type an alternative expression from memory.</li>
                      <li>Check the examples and grammar note.</li>
                      <li>Try another accepted phrase, then practise the model answer.</li>
                    </ol>
                    <p class="ws-muted" style="margin-top:10px;font-size:12px">Automatic matching uses a curated answer list. An unlisted answer is marked for self-review, not assigned an IELTS score.</p>
                  </section>
                </aside>
              </div>
            </div>

            <div class="ws-panel hidden" id="wsFoundationIntro" style="margin-bottom:14px;padding:14px 16px">
              <strong>Foundation pathway</strong>
              <div class="ws-muted" style="margin-top:4px">Complete lessons 01–08 first, then apply the skills to full reports in each category. Finish with the two transfer checks (09–10) in Independent mode.</div>
            </div>

            <div id="wsWritingWorkspace">
              <div class="ws-controls">
                <label class="ws-lesson-picker">Exercise<select aria-label="Choose exercise" class="select" id="wsLessonlist"></select></label>
                <label>Practice mode<select class="select" id="wsModeSelect"><option value="imitate">1 · Copy the model</option><option value="recall">2 · Recall from memory</option><option value="guided">3 · Write with hints</option><option value="independent">4 · Write independently</option></select></label>
                <details class="ws-source-picker">
                  <summary>Materials</summary>
                  <div id="wsLibrary">
                    <button type="button" data-wslib="original">Built-in exercises</button>
                    <button type="button" data-wslib="source">IELTS Liz resources</button>
                  </div>
                </details>
              </div>
              <div class="ws-mode-hint" id="wsModehint"></div>

              <div class="ws-workspace">
                <div class="ws-stack ws-ref-col">
                  <section class="ws-panel">
                    <div class="ws-label" id="wsOrigin"></div>
                    <h3 id="wsLessonTitle" style="font-size:18px"></h3>
                    <div class="ws-prompt" id="wsPrompt"></div>
                    <div class="ws-chart" id="wsChart"></div>
                    <details class="ws-extra" style="margin-top:10px">
                      <summary>Reference image (optional)</summary>
                      <div class="hidden" id="wsSourceTools" style="padding:12px">
                        <div class="ws-toolbar">
                          <label class="ws-muted">Add your permitted reference image <input accept="image/*" id="wsImageFile" type="file"></label>
                          <button type="button" class="btn btn-s btn-sm" id="wsRemoveImg">Remove image</button>
                        </div>
                      </div>
                    </details>
                    <small class="ws-muted" id="wsChartNote" style="display:block;margin-top:8px"></small>
                  </section>

                  <section class="ws-panel">
                    <div class="ws-toolbar">
                      <div>
                        <div class="ws-label">Reference answer</div>
                        <h3 id="wsModelHeading" style="font-size:16px">Model report</h3>
                      </div>
                      <button type="button" class="btn btn-s btn-sm" id="wsToggleModel">Hide model</button>
                    </div>
                    <div id="wsModelArea">
                      <div class="hidden" id="wsSourceRef">
                        <small class="ws-muted" style="display:block;margin-bottom:8px">Open the original lesson to read its chart and answer. You may add your own permitted reference text below; it stays in this browser.</small>
                        <textarea class="ws-refinput" id="wsReference" placeholder="Add your reference text here…"></textarea>
                      </div>
                      <div class="ws-model" id="wsModelText"></div>
                    </div>
                    <div class="ws-model-hidden hidden" id="wsModelHidden">Model hidden. Try to write from memory first.</div>
                  </section>
                </div>

                <div class="ws-stack">
                  <section class="ws-panel">
                    <div class="ws-label">Your writing</div>
                    <div class="ws-toolbar">
                      <h3 style="font-size:16px">Typing desk</h3>
                      <span class="ws-word" id="wsCount">0 words</span>
                    </div>
                    <textarea class="ws-editor" id="wsDraft" placeholder="Start typing here…" spellcheck="true"></textarea>
                    <div class="ws-toolbar">
                      <div class="ws-actionrow">
                        <button type="button" class="btn btn-s btn-sm" id="wsTimer">Start 20:00</button>
                        <button type="button" class="btn btn-ghost btn-sm" id="wsResetTimer">Reset timer</button>
                      </div>
                      <small class="ws-muted" id="wsSaveState">Saved locally</small>
                    </div>
                    <div class="ws-actionrow">
                      <button type="button" class="btn btn-p btn-sm" id="wsAiCheck">AI Check &amp; Coach</button>
                      <button type="button" class="btn btn-s btn-sm" id="wsComplete">Log practice session</button>
                      <button type="button" class="btn btn-s btn-sm" id="wsCompare">Compare with model</button>
                      <button type="button" class="btn btn-ghost btn-sm" id="wsClear">Clear draft</button>
                    </div>
                    <div class="ws-feedback hidden" id="wsFeedback"></div>
                    <div class="ws-ai-panel hidden" id="wsAiPanel"></div>
                  </section>

                  <details class="ws-extra" id="wsLogicDetails">
                    <summary>Writing hints &amp; paragraph plan</summary>
                    <section class="ws-panel" id="wsLogicPanel">
                      <div class="ws-label">Think before writing</div>
                      <h3 style="font-size:15px">Analysis &amp; paragraph plan</h3>
                      <ol class="ws-guide" id="wsLogic"></ol>
                      <hr style="border:0;border-top:1px solid var(--border);margin:14px 0">
                      <h3 style="font-size:15px">Useful expressions</h3>
                      <small class="ws-muted" id="wsPhraseNote"></small>
                      <div class="ws-phrases" id="wsPhrases"></div>
                    </section>
                  </details>

                  <details class="ws-extra">
                    <summary>Self-review checklist</summary>
                    <section class="ws-panel">
                      <div class="ws-checks" id="wsChecks"></div>
                      <small class="ws-muted">These checks and text similarity are practice aids, not an IELTS band score.</small>
                    </section>
                  </details>

                  <details class="ws-extra">
                    <summary>Mistake journal</summary>
                    <section class="ws-panel">
                      <small class="ws-muted" style="display:block;margin-bottom:8px">Write your error → corrected sentence → rule.</small>
                      <textarea class="ws-refinput" id="wsNotes" placeholder="Example: increased of 10% → increased by 10 percentage points…"></textarea>
                    </section>
                  </details>
                </div>
              </div>
            </div>

            <div class="ws-foot">
              Independent study tool. Original practice visuals and reports are not official IELTS questions or examiner-rated answers. IELTS Liz materials remain on <a href="https://ieltsliz.com/ielts-writing-task-1-lessons-and-tips/" rel="noopener" target="_blank">their original website</a>.
            </div>
          </main>
        </div>
      </div>
    `;

    el('wsTimer').onclick = () => {
      if (seconds === 0) return;
      if (interval) { clearInterval(interval); interval = null; timerText(); return; }
      interval = setInterval(() => {
        seconds = Math.max(0, seconds - 1);
        if (!seconds) { clearInterval(interval); interval = null; }
        timerText();
      }, 1000);
      timerText();
    };
    el('wsResetTimer').onclick = resetTimer;
    el('wsDraft').oninput = () => { state.drafts[current.id] = el('wsDraft').value; count(); save(); };
    el('wsNotes').oninput = () => { state.notes[current.id] = el('wsNotes').value; save(); };
    el('wsReference').oninput = () => { state.refs[current.id] = el('wsReference').value; save(); };
    el('wsToggleModel').onclick = () => { shown = !shown; modeRender(); };
    el('wsModeSelect').onchange = () => { state.mode = el('wsModeSelect').value; shown = state.mode === 'imitate'; modeRender(); save(); };
    container.querySelectorAll('[data-wslib]').forEach(b => {
      b.onclick = () => {
        state.lib = b.dataset.wslib;
        if (state.lib === 'original' && state.cat === 7) state.cat = 0;
        state.selected = null;
        renderCurrent();
      };
    });
    el('wsImageFile').onchange = () => {
      const file = el('wsImageFile').files[0];
      if (!file) return;
      const id = current.id;
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const scale = Math.min(1, 1100 / img.width, 1100 / img.height);
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
          state.images[id] = canvas.toDataURL('image/jpeg', 0.82);
          save();
          if (current.id === id) chartRender();
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
      el('wsImageFile').value = '';
    };
    el('wsRemoveImg').onclick = () => { delete state.images[current.id]; save(); chartRender(); };
    function feedback(s) { el('wsFeedback').textContent = s; el('wsFeedback').classList.remove('hidden'); }
    el('wsClear').onclick = () => {
      if (confirm('Clear this draft? Your journal and reference stay saved.')) {
        el('wsDraft').value = '';
        state.drafts[current.id] = '';
        count();
        save();
      }
    };
    el('wsComplete').onclick = () => {
      const n = word(el('wsDraft').value);
      if (!n) { feedback('Type something first. Even one paragraph is useful.'); return; }
      const day = datekey();
      if (state.logs.some(l => l.day === day && l.id === current.id && l.mode === state.mode && l.text === el('wsDraft').value)) {
        feedback('This unchanged draft is already logged today.');
        return;
      }
      state.logs.push({ day, id: current.id, title: current.title, mode: state.mode, words: n, text: el('wsDraft').value });
      save();
      stats();
      renderNav();
      feedback(`Session logged: ${n} words. ${current.mini ? 'Review the sample and correct any errors.' : n < 150 ? 'A short drill is fine; full reports need at least 150 words.' : 'Now review your overview, data and grammar.'}`);
    };
    el('wsCompare').onclick = () => {
      const ref = state.lib === 'source' ? state.refs[current.id] || '' : current.model;
      const typed = el('wsDraft').value;
      if (!ref.trim() || !typed.trim()) { feedback('Add a reference and type a draft before comparing.'); return; }
      const a = tokens(typed), b = tokens(ref);
      if (Math.max(a.length, b.length) > 2000) { feedback('Comparison supports up to 2,000 words per text.'); return; }
      const sim = Math.max(0, Math.round((1 - lev(a, b) / Math.max(1, a.length, b.length)) * 100));
      const first = a.findIndex((t, i) => t !== b[i]);
      let msg = `Reference similarity: ${sim}% (word-order edit similarity; not a band score).\nYour words: ${word(typed)} · Reference words: ${word(ref)}.\n`;
      if (first >= 0 || a.length !== b.length) {
        const i = first >= 0 ? first : Math.min(a.length, b.length);
        msg += `First word-order difference near word ${i + 1}:\nYou: ${a.slice(Math.max(0, i - 3), i + 7).join(' ')}\nReference: ${b.slice(Math.max(0, i - 3), i + 7).join(' ')}\n`;
      } else {
        msg += 'All normalized words match in order.\n';
      }
      msg += 'For recall or independent writing, different wording is fine. Check meaning, data accuracy and grammar yourself.';
      feedback(msg);
    };

    const WRITING_COACH_SYSTEM_PROMPT = `You are a supportive IELTS Academic Writing Task 1 coach.
Target standard: natural, clear, accurate IELTS Band 7.5 — NEVER stiff, robotic, archaic, or over-complicated (avoid forced Band 9 thesaurus words like "myriad", "ubiquitous", "exponentially skyrocketed").
Focus on:
1. Accurate grammar (tense, passive voice, prepositions like from/to/by/at, singular/plural agreement, articles).
2. Accurate data & chart comparison without inventing unsupported claims.
3. Natural, concise Band 7.5 phrasing and smooth sentence flow.
4. Helping the learner master reusable sentence patterns and create their own sentences.

Return ONLY valid JSON (no markdown fences, no commentary) with this exact shape:
{
  "estimatedBand": "e.g. 6.5 - 7.0",
  "summary": "1-2 encouraging sentences on clarity, task achievement, and naturalness.",
  "strengths": ["1-2 specific things done well"],
  "errors": [{"original": "exact snippet", "fix": "natural Band 7.5 fix", "reason": "concise rule"}],
  "naturalUpgrades": [{"original": "stiff or wordy phrase", "better": "natural Band 7.5 phrase", "why": "brief reason"}],
  "patternDrills": [{"pattern": "reusable frame with [placeholders]", "example": "one natural example for this task", "tryPrompt": "short prompt for learner to write their own sentence"}],
  "revisedVersion": "Natural Band 7.5 revision preserving the learner's own ideas and voice."
}`;

    const PATTERN_CHECK_SYSTEM_PROMPT = `You are an IELTS Writing Task 1 coach checking ONE practice sentence written by a learner.
Target standard: natural, clear IELTS Band 7.5 (not stiff or over-academic).
Return ONLY valid JSON:
{
  "ok": true or false,
  "feedback": "1-2 concise sentences praising what works or explaining any grammar/naturalness issue.",
  "improvedSentence": "Natural Band 7.5 version of their sentence."
}`;

    async function callWritingAI(messages, maxTokens = 2200) {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ task: 'writing', expectJson: true, messages, temperature: 0.25, max_tokens: maxTokens }),
        signal: AbortSignal.timeout(45000)
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || `AI error ${res.status}`);
      const content = data.choices?.[0]?.message?.content || '';
      const clean = String(content).replace(/<think>[\s\S]*?<\/think>/gi, '').trim().replace(/^```(?:json)?\s*|\s*```$/g, '');
      return { parsed: JSON.parse(clean), model: res.headers.get('X-AI-Model') || 'deepseek-v4.1-flash:free' };
    }

    function appendToJournal(line) {
      const notesEl = el('wsNotes');
      if (!notesEl || !current) return;
      const existing = notesEl.value.trim();
      if (existing.includes(line)) return;
      notesEl.value = existing ? existing + '\n' + line : line;
      state.notes[current.id] = notesEl.value;
      save();
    }

    function renderAiCoach(result, modelName) {
      const panel = el('wsAiPanel');
      if (!panel) return;
      const strengths = Array.isArray(result.strengths) ? result.strengths : [];
      const errors = Array.isArray(result.errors) ? result.errors : [];
      const upgrades = Array.isArray(result.naturalUpgrades) ? result.naturalUpgrades : [];
      const drills = Array.isArray(result.patternDrills) ? result.patternDrills : [];

      panel.innerHTML = `
        <div class="ws-ai-head">
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
            <span class="ws-ai-band">Band 7.5 Coach · ${esc(result.estimatedBand || 'Review')}</span>
            <span class="ws-ai-model">Model: ${esc(modelName)}</span>
          </div>
          <button type="button" class="btn btn-ghost btn-sm" id="wsAiClose">Close</button>
        </div>
        <div style="font-size:13px;line-height:1.6;color:var(--text)">${esc(result.summary || '')}</div>
        ${strengths.length ? `<div class="ws-ai-section"><h4>What works well</h4><div class="ws-ai-list">${strengths.map(s => `<div class="ws-ai-item">✓ ${esc(s)}</div>`).join('')}</div></div>` : ''}
        <div class="ws-ai-section">
          <h4>Errors &amp; fixes (${errors.length})</h4>
          ${errors.length ? `<div class="ws-ai-list">${errors.map((er, idx) => `
            <div class="ws-ai-item">
              <div class="ws-ai-diff"><span class="ws-ai-bad">${esc(er.original)}</span> → <span class="ws-ai-good">${esc(er.fix)}</span></div>
              <div class="ws-muted" style="font-size:12px">${esc(er.reason)}</div>
              <button type="button" class="btn btn-ghost btn-sm" data-save-err="${idx}" style="margin-top:6px;padding:4px 8px;font-size:11px">+ Save to Mistake journal</button>
            </div>`).join('')}</div>` : `<div class="ws-ai-item">No clear grammar or data errors found.</div>`}
        </div>
        ${upgrades.length ? `<div class="ws-ai-section">
          <h4>Make it sound more natural (Band 7.5)</h4>
          <div class="ws-ai-list">${upgrades.map(u => `
            <div class="ws-ai-item">
              <div class="ws-ai-diff"><span class="ws-muted">${esc(u.original)}</span> → <span class="ws-ai-good">${esc(u.better)}</span></div>
              <div class="ws-muted" style="font-size:12px">${esc(u.why)}</div>
            </div>`).join('')}</div>
        </div>` : ''}
        ${drills.length ? `<div class="ws-ai-section">
          <h4>Master these sentence patterns &amp; write your own</h4>
          <div class="ws-ai-list">${drills.map((dr, idx) => `
            <div class="ws-pattern-card" data-pattern-idx="${idx}">
              <div class="ws-pattern-frame">${esc(dr.pattern)}</div>
              <div style="font-size:12px;color:var(--text2)"><b>Example:</b> ${esc(dr.example)}</div>
              <div style="font-size:12px;color:var(--muted)"><b>Your turn:</b> ${esc(dr.tryPrompt)}</div>
              <div class="ws-pattern-try">
                <input type="text" class="input" data-pattern-in="${idx}" placeholder="Write your own sentence using this pattern…">
                <button type="button" class="btn btn-s btn-sm" data-pattern-check="${idx}">Check</button>
              </div>
              <div class="ws-pattern-fb hidden" data-pattern-fb="${idx}"></div>
            </div>`).join('')}</div>
        </div>` : ''}
        ${result.revisedVersion ? `<div class="ws-ai-section">
          <div class="ws-toolbar" style="margin:0 0 6px"><h4 style="margin:0">Natural Band 7.5 revision of your draft</h4><button type="button" class="btn btn-ghost btn-sm" id="wsCopyRevision">Copy</button></div>
          <div class="ws-ai-revision" id="wsRevisionText">${esc(result.revisedVersion)}</div>
        </div>` : ''}
      `;
      panel.classList.remove('hidden');

      el('wsAiClose').onclick = () => panel.classList.add('hidden');
      panel.querySelectorAll('[data-save-err]').forEach(btn => {
        btn.onclick = () => {
          const er = errors[+btn.dataset.saveErr];
          if (!er) return;
          appendToJournal(`${er.original} → ${er.fix} (${er.reason})`);
          btn.textContent = 'Saved ✓';
          btn.disabled = true;
        };
      });
      if (el('wsCopyRevision')) {
        el('wsCopyRevision').onclick = async () => {
          try {
            await navigator.clipboard.writeText(result.revisedVersion);
            el('wsCopyRevision').textContent = 'Copied ✓';
            setTimeout(() => { if (el('wsCopyRevision')) el('wsCopyRevision').textContent = 'Copy'; }, 900);
          } catch {}
        };
      }
      panel.querySelectorAll('[data-pattern-check]').forEach(btn => {
        btn.onclick = async () => {
          const idx = +btn.dataset.patternCheck;
          const inp = panel.querySelector(`[data-pattern-in="${idx}"]`);
          const fb = panel.querySelector(`[data-pattern-fb="${idx}"]`);
          const sentence = inp?.value.trim() || '';
          if (!sentence) { inp?.focus(); return; }
          btn.disabled = true;
          fb.classList.remove('hidden', 'bad');
          fb.textContent = 'Checking your sentence…';
          try {
            const { parsed } = await callWritingAI([
              { role: 'system', content: PATTERN_CHECK_SYSTEM_PROMPT },
              { role: 'user', content: JSON.stringify({ taskTitle: current.title, targetPattern: drills[idx].pattern, learnerSentence: sentence }) }
            ], 600);
            fb.classList.toggle('bad', !parsed.ok);
            fb.innerHTML = `<strong>${parsed.ok ? 'Natural Band 7.5!' : 'Needs adjustment:'}</strong> ${esc(parsed.feedback || '')}${parsed.improvedSentence ? `<br><b>Suggested:</b> ${esc(parsed.improvedSentence)}` : ''}`;
          } catch (err) {
            fb.classList.add('bad');
            fb.textContent = err.message || 'Could not check sentence.';
          } finally {
            btn.disabled = false;
          }
        };
      });
    }

    el('wsAiCheck').onclick = async () => {
      const draft = el('wsDraft')?.value.trim() || '';
      if (!draft) { feedback('Write at least one sentence before running AI Check & Coach.'); return; }
      const btn = el('wsAiCheck');
      const panel = el('wsAiPanel');
      btn.disabled = true;
      btn.textContent = 'Checking…';
      panel.classList.remove('hidden');
      panel.innerHTML = '<div class="ws-muted">DeepSeek AI is reviewing your draft for natural Band 7.5 grammar, data accuracy, and sentence patterns…</div>';
      try {
        const payload = {
          exercise: current.title,
          prompt: el('wsPrompt')?.textContent || current.prompt || '',
          mode: state.mode,
          chartData: state.lib === 'original' ? current.data : undefined,
          learnerDraft: draft
        };
        const { parsed, model } = await callWritingAI([
          { role: 'system', content: WRITING_COACH_SYSTEM_PROMPT },
          { role: 'user', content: JSON.stringify(payload) }
        ], 2200);
        renderAiCoach(parsed, model);
      } catch (err) {
        panel.innerHTML = `<div style="color:var(--coral);font-size:13px">AI Coach unavailable: ${esc(err.message)}</div>`;
      } finally {
        btn.disabled = false;
        btn.textContent = 'AI Check & Coach';
      }
    };
    el('wsExport').onclick = () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'ielts-writing-progress-' + datekey() + '.json';
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    };
    container.querySelectorAll('[data-wsstudy]').forEach(b => {
      b.onclick = () => { state.study = b.dataset.wsstudy; bankOpen = false; save(); renderStudy(); };
    });
    el('wsBankToggle').onclick = () => {
      bankOpen = !bankOpen;
      el('wsPhraseBank').classList.toggle('hidden', !bankOpen);
      el('wsBankToggle').textContent = bankOpen ? 'Hide phrase bank' : 'Show phrase bank';
    };
    el('wsDrillPrev').onclick = () => selectDrill(drillIndex() - 1);
    el('wsDrillNext').onclick = () => selectDrill(drillIndex() + 1);
    el('wsDrillReset').onclick = () => {
      if (confirm('Reset phrase answers for this category? Your writing drafts and session history stay saved.')) {
        state.phrase[state.cat] = {};
        state.phraseIndex[state.cat] = 0;
        save();
        renderDrills();
      }
    };
    el('wsDrillLog').onclick = () => {
      const a = phraseState();
      const matched = Object.values(a).filter(x => x.status === 'match').length;
      const reviewed = Object.values(a).filter(x => x.status).length;
      const words = Object.values(a).reduce((n, x) => n + word(x.text || ''), 0);
      const title = [...CATS, 'General skills'][state.cat];
      const text = JSON.stringify(a);
      const id = 'phrase-' + state.cat;
      const day = datekey();
      if (!reviewed || !words) { el('wsDrillLogMessage').textContent = 'Type and check at least one answer first.'; return; }
      if (state.logs.some(l => l.day === day && l.id === id && l.text === text)) {
        el('wsDrillLogMessage').textContent = 'This unchanged session has already been logged today.';
        return;
      }
      state.logs.push({ day, id, title, mode: 'phrase practice', words, text, matched, reviewed });
      save();
      stats();
      el('wsDrillLogMessage').textContent = `Session logged: ${reviewed} reviewed, ${matched} recognised alternatives, ${words} typed words.`;
    };

    renderCurrent();
  }

  function stop() {
    clearInterval(interval);
    interval = null;
  }

  function getContext() {
    const category = [...CATS, 'General skills'][state.cat] || 'General skills';
    const e = current || list()[0] || EX[0];
    const src = state.lib === 'source';
    const example = src ? (EX.find(x => x.cat === e.cat) || EX[0]) : e;
    const items = drillItems();
    const d = items[drillIndex()];
    const drillEntryData = drillEntry(drillIndex());
    return {
      category,
      studyMode: state.study,
      practiceMode: state.mode,
      lessonTitle: e?.title || '',
      prompt: e?.prompt || '',
      chartData: src ? null : e?.data,
      logic: src ? sourceGuides[e.cat] : example?.logic || [],
      phrases: example?.phrases || [],
      model: src ? (state.refs[e.id] || '') : (e?.model || ''),
      draft: state.drafts[e?.id] || '',
      notes: state.notes[e?.id] || '',
      currentDrill: d ? {
        skill: d[0],
        sentence: `${d[1]}[${d[2]}]${d[3]}`,
        cue: d[2],
        acceptedAlternatives: d[4].split('|'),
        grammarNote: d[5],
        learnerInput: drillEntryData?.text || ''
      } : null
    };
  }

  root.WritingStudio = {
    render,
    stop,
    getContext,
    _internal: { CATS, EX, SOURCES, DRILLS, normPhrase, tokens, lev, visual }
  };
})(typeof window !== 'undefined' ? window : globalThis);
