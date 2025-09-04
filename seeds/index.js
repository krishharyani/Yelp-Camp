const mongoose = require('mongoose');
const Campground = require('../models/campground')

main().catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/yelp-camp');
}

const sampleCampgrounds = [
  { title: "Mistwood Pines", location: "Huntsville, ON" },
  { title: "Glacier View", location: "Banff, AB" },
  { title: "Cedar Hollow", location: "Killarney, ON" },
  { title: "Raven's Rest", location: "Chelsea, QC" },
  { title: "Lakeside Ridge", location: "Bracebridge, ON" },
  { title: "Bear Creek", location: "Jasper, AB" },
  { title: "Driftwood Bay", location: "Tofino, BC" },
  { title: "Maple Grove", location: "The Blue Mountains, ON" },
  { title: "Thunder Point", location: "Thunder Bay, ON" },
  { title: "Coastal Spruce", location: "Alma, NB" },
  { title: "Aurora Camp", location: "Yellowknife, NT" },
  { title: "Whispering Falls", location: "Field, BC" },
  { title: "Prairie Light", location: "Waterton Park, AB" },
  { title: "Harbour View", location: "Rocky Harbour, NL" },
  { title: "Sugar Maple Flats", location: "Picton, ON" },
  { title: "Eagle's Lookout", location: "Mont-Tremblant, QC" },
  { title: "Sand Dune Cove", location: "Cavendish, PE" },
  { title: "Point Pelee Shores", location: "Leamington, ON" },
  { title: "Rainshadow Camp", location: "Whistler, BC" },
  { title: "Cape Vista", location: "Ingonish, NS" },
  { title: "Starlight Haven", location: "Kelowna, BC" },
  { title: "Fox Den", location: "Whitehorse, YT" },
  { title: "Birchwood Retreat", location: "Sudbury, ON" },
  { title: "Canyon Echo", location: "Drumheller, AB" },
  { title: "Silver Lake", location: "Perth, ON" },
  { title: "Pinecone Ridge", location: "Prince George, BC" },
  { title: "Golden Prairie", location: "Regina, SK" },
  { title: "Crystal Cove", location: "Nanaimo, BC" },
  { title: "Hidden Hollow", location: "North Bay, ON" },
  { title: "Falcon Nest", location: "Winnipeg, MB" },
  { title: "Moose Crossing", location: "Saskatoon, SK" },
  { title: "Ironwood Flats", location: "Kingston, ON" },
  { title: "Coyote Valley", location: "Kamloops, BC" },
  { title: "Wildflower Meadow", location: "Guelph, ON" },
  { title: "Granite Bluff", location: "Kenora, ON" },
  { title: "Blue Heron Point", location: "Owen Sound, ON" },
  { title: "Sunset Bluff", location: "Calgary, AB" },
  { title: "Aspen Ridge", location: "Lethbridge, AB" },
  { title: "Northern Lights Camp", location: "Iqaluit, NU" },
  { title: "Timberline Rest", location: "Fort McMurray, AB" },
  { title: "Horizon Shores", location: "Charlottetown, PE" },
  { title: "Echo Valley", location: "Red Deer, AB" },
  { title: "Spruce Creek", location: "Halifax, NS" },
  { title: "Cedar Bluff", location: "Saint John, NB" },
  { title: "Rolling Hills", location: "Medicine Hat, AB" },
  { title: "Frosty Pines", location: "Whitecourt, AB" },
  { title: "Willow Bend", location: "London, ON" },
  { title: "Clearwater Bay", location: "Kelowna, BC" },
  { title: "Great Bear Den", location: "Prince Rupert, BC" },
  { title: "Shimmering Lake", location: "Penticton, BC" },
  { title: "Trillium Woods", location: "Peterborough, ON" },
  { title: "Eagle Creek", location: "Chilliwack, BC" },
  { title: "Silver Birch Point", location: "Cornwall, ON" },
  { title: "Rocky Ridge", location: "Edmonton, AB" },
  { title: "Loon Harbour", location: "Sault Ste. Marie, ON" },
  { title: "Prairie Sky", location: "Moose Jaw, SK" },
  { title: "Harbor Pines", location: "St. John’s, NL" },
  { title: "Snowcap Retreat", location: "Revelstoke, BC" },
  { title: "Riverbend", location: "Fredericton, NB" }
];

const seedDB = async () => {
  await Campground.deleteMany({});
  console.log("🗑️ Deleted old campgrounds");

  for (let camp of sampleCampgrounds) {
    const price = Math.floor(Math.random() * 30) + 10; // $10 - $40
    const newCamp = new Campground({
      title: camp.title,
      location: camp.location,
      image: `https://picsum.photos/400?random=${Math.random()}`, // Unsplash woods collection
      price,
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent ac magna justo. Vivamus at est nec orci sollicitudin malesuada."
    });
    await newCamp.save();
  }
}

seedDB().then(() => {
    mongoose.connection.close();
})