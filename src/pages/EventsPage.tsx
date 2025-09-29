import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Clock, Users, Search, Filter, ChevronDown } from 'lucide-react';
import { Event } from '../types';

const EventsPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [sortBy, setSortBy] = useState('date');

  // Mock events data
  const events: Event[] = [
    {
      id: '1',
      title: 'Machine Learning Workshop',
      description: 'Hands-on workshop covering ML fundamentals, algorithms, and practical implementation using Python and scikit-learn.',
      date: '2025-01-25',
      time: '10:00 AM',
      venue: 'Auditorium A',
      type: 'workshop',
      organizer: 'IEEE Computer Society',
      registrationRequired: true,
      maxParticipants: 50,
      currentParticipants: 45,
      images: ['https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800'],
      createdBy: 'officer1',
      createdAt: '2025-01-10T10:00:00Z',
      tags: ['ML', 'AI', 'Python', 'Workshop']
    },
    {
      id: '2',
      title: 'IoT Innovation Seminar',
      description: 'Explore the latest trends in Internet of Things, smart devices, and connected systems.',
      date: '2025-01-28',
      time: '2:00 PM',
      venue: 'Conference Hall',
      type: 'seminar',
      organizer: 'IEEE IoT Chapter',
      registrationRequired: true,
      maxParticipants: 40,
      currentParticipants: 30,
      images: ['https://images.pexels.com/photos/3861458/pexels-photo-3861458.jpeg?auto=compress&cs=tinysrgb&w=800'],
      createdBy: 'officer2',
      createdAt: '2025-01-12T14:00:00Z',
      tags: ['IoT', 'Innovation', 'Smart Devices']
    },
    {
      id: '3',
      title: 'Coding Competition 2025',
      description: 'Annual programming contest featuring algorithmic challenges and prizes for top performers.',
      date: '2025-02-02',
      time: '9:00 AM',
      venue: 'Computer Lab',
      type: 'competition',
      organizer: 'IEEE Student Branch',
      registrationRequired: true,
      maxParticipants: 30,
      currentParticipants: 25,
      images: ['https://images.pexels.com/photos/3861972/pexels-photo-3861972.jpeg?auto=compress&cs=tinysrgb&w=800'],
      createdBy: 'officer1',
      createdAt: '2025-01-08T09:00:00Z',
      tags: ['Programming', 'Competition', 'Algorithms']
    },
    {
      id: '4',
      title: 'Renewable Energy Conference',
      description: 'International conference on sustainable energy solutions and green technologies.',
      date: '2025-02-15',
      time: '9:00 AM',
      venue: 'Main Auditorium',
      type: 'conference',
      organizer: 'IEEE Power & Energy Society',
      registrationRequired: true,
      maxParticipants: 100,
      currentParticipants: 75,
      images: ['https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800'],
      createdBy: 'officer3',
      createdAt: '2025-01-05T15:30:00Z',
      tags: ['Renewable Energy', 'Sustainability', 'Green Tech']
    }
  ];

  const eventTypes = [
    { value: 'all', label: 'All Events' },
    { value: 'workshop', label: 'Workshops' },
    { value: 'seminar', label: 'Seminars' },
    { value: 'competition', label: 'Competitions' },
    { value: 'conference', label: 'Conferences' }
  ];

  const filteredEvents = events
    .filter(event => {
      const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          event.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesType = selectedType === 'all' || event.type === selectedType;
      return matchesSearch && matchesType;
    })
    .sort((a, b) => {
      if (sortBy === 'date') {
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      }
      if (sortBy === 'popularity') {
        return b.currentParticipants - a.currentParticipants;
      }
      return a.title.localeCompare(b.title);
    });

  const getTypeColor = (type: string) => {
    const colors = {
      workshop: 'bg-blue-100 text-blue-800',
      seminar: 'bg-green-100 text-green-800',
      competition: 'bg-purple-100 text-purple-800',
      conference: 'bg-orange-100 text-orange-800'
    };
    return colors[type as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">IEEE Events</h1>
          <p className="text-gray-600 max-w-2xl">
            Discover upcoming technical events, workshops, and seminars designed to advance your knowledge and skills in technology and engineering.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search events..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* Type Filter */}
            <div className="relative">
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                {eventTypes.map(type => (
                  <option key={type.value} value={type.value}>{type.label}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5 pointer-events-none" />
            </div>

            {/* Sort */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="date">Sort by Date</option>
                <option value="popularity">Sort by Popularity</option>
                <option value="title">Sort by Title</option>
              </select>
              <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredEvents.map((event) => (
            <div key={event.id} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 overflow-hidden group">
              {/* Event Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={event.images[0]}
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                />
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium capitalize ${getTypeColor(event.type)}`}>
                    {event.type}
                  </span>
                </div>
                <div className="absolute top-4 right-4 bg-white rounded-lg p-2 text-center">
                  <div className="text-xl font-bold text-gray-900">
                    {new Date(event.date).getDate()}
                  </div>
                  <div className="text-xs text-gray-600">
                    {new Date(event.date).toLocaleDateString('en-US', { month: 'short' })}
                  </div>
                </div>
              </div>

              {/* Event Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {event.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-2">
                  {event.description}
                </p>

                {/* Event Details */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-gray-600">
                    <Calendar className="h-4 w-4 mr-2 flex-shrink-0" />
                    <span className="text-sm">
                      {new Date(event.date).toLocaleDateString('en-US', { 
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Clock className="h-4 w-4 mr-2 flex-shrink-0" />
                    <span className="text-sm">{event.time}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <MapPin className="h-4 w-4 mr-2 flex-shrink-0" />
                    <span className="text-sm">{event.venue}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Users className="h-4 w-4 mr-2 flex-shrink-0" />
                    <span className="text-sm">
                      {event.currentParticipants}/{event.maxParticipants} registered
                    </span>
                  </div>
                </div>

                {/* Registration Progress */}
                <div className="mb-4">
                  <div className="flex justify-between text-sm text-gray-600 mb-1">
                    <span>Registration Progress</span>
                    <span>{Math.round((event.currentParticipants / event.maxParticipants!) * 100)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full transition-all duration-200"
                      style={{ width: `${(event.currentParticipants / event.maxParticipants!) * 100}%` }}
                    ></div>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {event.tags.slice(0, 3).map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-gray-100 text-gray-700 rounded-md text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                  {event.tags.length > 3 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-md text-xs">
                      +{event.tags.length - 3} more
                    </span>
                  )}
                </div>

                {/* Action Button */}
                <Link
                  to={`/events/${event.id}`}
                  className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors text-center block"
                >
                  View Details & Register
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredEvents.length === 0 && (
          <div className="text-center py-12">
            <div className="bg-white rounded-lg shadow-sm p-12">
              <Filter className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No events found</h3>
              <p className="text-gray-600">Try adjusting your search or filter criteria.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EventsPage;