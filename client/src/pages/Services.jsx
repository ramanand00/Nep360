import React from 'react';
import { Phone, Ambulance, Shield, Heart, Zap, AlertTriangle, Users, Home, Globe } from 'lucide-react';

const Services = () => {
  // Emergency contacts data
  const emergencyContacts = [
    {
      category: "General Emergency Services",
      icon: <AlertTriangle className="w-6 h-6" />,
      contacts: [
        { name: "Police", number: "100", description: "Emergency police assistance" },
        { name: "Fire Brigade", number: "101", description: "Fire and rescue services" },
        { name: "Ambulance", number: "102", description: "Medical emergency services" },
        { name: "Traffic Control", number: "103", description: "Traffic police and road assistance" },
        { name: "Child Missing Emergency", number: "104", description: "Missing child reporting" }
      ]
    },
    {
      category: "Army and Security Services",
      icon: <Shield className="w-6 h-6" />,
      contacts: [
        { name: "Kathmandu Valley Nepal Army", number: "105", description: "Army headquarters" },
        { name: "Central Army", number: "106", description: "Central army command" },
        { name: "CIAA", number: "107", description: "Corruption investigation authority" },
        { name: "Armed Police Force (APF)", number: "1114", description: "APF emergency" },
        { name: "Nepal Police Headquarters", number: "1113", description: "Police headquarters" },
        { name: "APF Headquarters Halchok", number: "1114", description: "APF main headquarters" }
      ]
    },
    {
      category: "Health and Child Services",
      icon: <Heart className="w-6 h-6" />,
      contacts: [
        { name: "Child Rights", number: "1098", description: "Child protection and rights" },
        { name: "Health Emergency", number: "1115", description: "General health emergencies" },
        { name: "National Women Commission", number: "1145", description: "Women's rights and safety" },
        { name: "Human Trafficking Bureau", number: "1177", description: "Anti-human trafficking" }
      ]
    },
    {
      category: "Utilities and Public Services",
      icon: <Zap className="w-6 h-6" />,
      contacts: [
        { name: "Black Market", number: "1137", description: "Illegal trade reporting" },
        { name: "Energy Ministry", number: "1155", description: "Energy department" },
        { name: "Electricity Line", number: "1151", description: "Electrical emergencies" },
        { name: "Nepal Electricity Authority", number: "1150", description: "Power utility" },
        { name: "Nepal Red Cross Service", number: "1130", description: "Red cross emergency" }
      ]
    },
    {
      category: "Disaster and Tourism",
      icon: <Globe className="w-6 h-6" />,
      contacts: [
        { name: "Natural Disaster", number: "1149", description: "Disaster management" },
        { name: "Corona Enquiry", number: "1140", description: "COVID-19 information" },
        { name: "Tourist Police", number: "1144", description: "Tourist assistance" }
      ]
    },
    {
      category: "General Inquiries",
      icon: <Users className="w-6 h-6" />,
      contacts: [
        { name: "Telephone Enquiry", number: "197", description: "General phone directory" },
        { name: "Hello Sarkar", number: "1111", description: "Prime Minister's office" },
        { name: "Home Ministry", number: "1112", description: "Home affairs department" },
        { name: "Dish Home Toll-Free", number: "16600122000", description: "Satellite TV service" },
        { name: "Police Information Unit", number: "16600141516", description: "Police information" }
      ]
    },
    {
      category: "Additional Emergency Contacts",
      icon: <Ambulance className="w-6 h-6" />,
      contacts: [
        { name: "Poison Control Centre", number: "014502011", description: "TU Teaching Hospital, Kathmandu" },
        { name: "Helicopter Rescue", number: "+9779851188551", description: "Emergency helicopter service" },
        { name: "Heli Ambulance Charter", number: "+9779860939995", description: "Air ambulance service" },
        { name: "Nepal Helicopter Service", number: "+9779818392976", description: "Helicopter services" },
        { name: "Simrik Air Helicopter", number: "+9779818392976", description: "Air rescue services" },
        { name: "Kailash Helicopter", number: "+9779851030013", description: "Mountain rescue" },
        { name: "Prabhu Helicopter", number: "+977014169308", description: "Helicopter charter" }
      ]
    }
  ];

  const handleCall = (phoneNumber) => {
    // Remove any non-digit characters except + for international numbers
    const cleanNumber = phoneNumber.replace(/[^\d+]/g, '');
    
    // Create tel: link
    const telLink = `tel:${cleanNumber}`;
    
    // Try to initiate the call
    window.location.href = telLink;
    
    // Fallback: Show the number if the link doesn't work
    setTimeout(() => {
      if (!document.hidden) {
        alert(`If call doesn't start automatically, please dial: ${cleanNumber}`);
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Emergency Services & Contacts
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Quick access to emergency services, helplines, and important contacts across Nepal. 
            Tap any card to call instantly.
          </p>
        </div>

        {/* Emergency Contacts Grid */}
        <div className="space-y-8">
          {emergencyContacts.map((category, categoryIndex) => (
            <div key={categoryIndex} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              {/* Category Header */}
              <div className="bg-gradient-to-r from-nep-600 to-nep-700 px-6 py-4">
                <div className="flex items-center space-x-3">
                  <div className="text-white">
                    {category.icon}
                  </div>
                  <h2 className="text-xl font-bold text-white">
                    {category.category}
                  </h2>
                </div>
              </div>

              {/* Contacts Grid */}
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {category.contacts.map((contact, contactIndex) => (
                    <div
                      key={contactIndex}
                      onClick={() => handleCall(contact.number)}
                      className="bg-gray-50 rounded-lg p-4 cursor-pointer hover:shadow-md transition-all duration-200 border border-gray-200 hover:border-nep-500 group"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900 text-lg group-hover:text-nep-600 transition-colors">
                            {contact.name}
                          </h3>
                          <p className="text-gray-600 text-sm mt-1">
                            {contact.description}
                          </p>
                          <div className="flex items-center space-x-2 mt-3">
                            <Phone className="w-4 h-4 text-nep-600" />
                            <span className="font-mono text-nep-700 font-semibold">
                              {contact.number}
                            </span>
                          </div>
                        </div>
                        <div className="bg-nep-100 text-nep-600 p-2 rounded-lg group-hover:bg-nep-600 group-hover:text-white transition-colors">
                          <Phone className="w-5 h-5" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Important Notice */}
        <div className="mt-12 bg-yellow-50 border border-yellow-200 rounded-xl p-6">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="text-lg font-semibold text-yellow-800 mb-2">
                Important Information
              </h3>
              <ul className="text-yellow-700 space-y-1 text-sm">
                <li>• Use these numbers responsibly for genuine emergencies only</li>
                <li>• Calls may be recorded for quality and training purposes</li>
                <li>• For non-emergency inquiries, use the general inquiry numbers</li>
                <li>• Save important numbers in your phone for quick access</li>
                <li>• International numbers require country code +977 for Nepal</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Quick Action Buttons */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          <button
            onClick={() => handleCall('100')}
            className="bg-red-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-red-700 transition-colors flex items-center justify-center space-x-2"
          >
            <Shield className="w-5 h-5" />
            <span>Police 100</span>
          </button>
          <button
            onClick={() => handleCall('101')}
            className="bg-orange-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-orange-700 transition-colors flex items-center justify-center space-x-2"
          >
            <AlertTriangle className="w-5 h-5" />
            <span>Fire 101</span>
          </button>
          <button
            onClick={() => handleCall('102')}
            className="bg-green-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center justify-center space-x-2"
          >
            <Ambulance className="w-5 h-5" />
            <span>Ambulance 102</span>
          </button>
          <button
            onClick={() => handleCall('1111')}
            className="bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
          >
            <Users className="w-5 h-5" />
            <span>Hello Sarkar</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Services;