import React, { useState, useEffect } from 'react';
import { auth, storage } from '../App';
import { updateProfile } from 'firebase/auth';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { 
  User, 
  Camera, 
  Edit3, 
  Save, 
  X, 
  Trophy, 
  Target, 
  BookOpen, 
  TrendingUp,
  Calendar,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  GraduationCap,
  Star
} from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import LoadingSpinner from '../components/ui/LoadingSpinner';

const Profile = () => {
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [formData, setFormData] = useState({
    displayName: '',
    email: '',
    phone: '',
    location: '',
    occupation: '',
    education: '',
    bio: ''
  });

  // Dashboard stats
  const [stats] = useState({
    assessmentsCompleted: 3,
    careerMatches: 12,
    skillsAcquired: 8,
    coursesCompleted: 5
  });

  // Recent activities
  const [activities] = useState([
    { id: 1, type: 'assessment', title: 'Completed Personality Assessment', date: '2 hours ago', score: 95 },
    { id: 2, type: 'course', title: 'JavaScript Fundamentals', date: '1 day ago', progress: 100 },
    { id: 3, type: 'match', title: 'New Career Match: Full Stack Developer', date: '3 days ago', match: 92 },
    { id: 4, type: 'skill', title: 'Added React.js to Skills', date: '1 week ago', level: 'Intermediate' }
  ]);

  useEffect(() => {
    const currentUser = auth.currentUser;
    if (currentUser) {
      setUser(currentUser);
      setFormData({
        displayName: currentUser.displayName || '',
        email: currentUser.email || '',
        phone: currentUser.phoneNumber || '',
        location: '',
        occupation: '',
        education: '',
        bio: ''
      });
    }
  }, []);

  const handleImageUpload = async (event) => {
    const file = event.target.files[0];
    if (!file || !user) return;

    setUploadingImage(true);
    try {
      const imageRef = ref(storage, `avatars/${user.uid}`);
      await uploadBytes(imageRef, file);
      const downloadURL = await getDownloadURL(imageRef);
      
      await updateProfile(user, { photoURL: downloadURL });
      setUser({ ...user, photoURL: downloadURL });
    } catch (error) {
      console.error('Error uploading image:', error);
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSaveProfile = async () => {
    if (!user) return;

    setLoading(true);
    try {
      await updateProfile(user, { 
        displayName: formData.displayName 
      });
      setUser({ ...user, displayName: formData.displayName });
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case 'assessment': return Trophy;
      case 'course': return BookOpen;
      case 'match': return Target;
      case 'skill': return Star;
      default: return Calendar;
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Header Section */}
        <div className="mb-12">
          <Card className="relative overflow-hidden" padding="large">
            {/* Background pattern */}
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-purple-500/5" />
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-accent/10 to-purple-500/10 rounded-full -translate-y-32 translate-x-32" />
            
            <div className="relative z-10">
              <div className="flex flex-col lg:flex-row items-start lg:items-center space-y-6 lg:space-y-0 lg:space-x-8">
                {/* Avatar Section */}
                <div className="relative">
                  <div className="relative group">
                    {user.photoURL ? (
                      <img
                        src={user.photoURL}
                        alt="Profile"
                        className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-xl"
                      />
                    ) : (
                      <div className="w-32 h-32 bg-gradient-to-br from-accent to-purple-500 rounded-full flex items-center justify-center border-4 border-white shadow-xl">
                        <User className="w-16 h-16 text-white" />
                      </div>
                    )}
                    
                    {/* Upload overlay */}
                    <div className="absolute inset-0 bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center cursor-pointer">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        disabled={uploadingImage}
                      />
                      {uploadingImage ? (
                        <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <Camera className="w-8 h-8 text-white" />
                      )}
                    </div>
                  </div>
                </div>

                {/* Profile Info */}
                <div className="flex-1">
                  {isEditing ? (
                    <div className="space-y-4">
                      <input
                        type="text"
                        value={formData.displayName}
                        onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
                        className="text-3xl font-bold bg-transparent border-b-2 border-accent focus:outline-none focus:border-purple-500 transition-colors duration-200"
                        placeholder="Enter your name"
                      />
                      <textarea
                        value={formData.bio}
                        onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                        className="w-full p-3 border-2 border-gray-200 rounded-xl focus:border-accent focus:outline-none transition-colors duration-200"
                        rows="3"
                        placeholder="Tell us about yourself..."
                      />
                    </div>
                  ) : (
                    <div>
                      <div className="flex items-center space-x-4 mb-4">
                        <h1 className="text-3xl lg:text-4xl font-black text-gray-900">
                          {user.displayName || 'Welcome!'}
                        </h1>
                        <Button
                          size="small"
                          variant="outline"
                          onClick={() => setIsEditing(true)}
                        >
                          <Edit3 className="w-4 h-4 mr-2" />
                          Edit
                        </Button>
                      </div>
                      <div className="flex flex-wrap gap-4 text-gray-600">
                        <div className="flex items-center space-x-2">
                          <Mail className="w-5 h-5 text-accent" />
                          <span>{user.email}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-5 h-5 text-accent" />
                          <span>Member since {new Date(user.metadata.creationTime).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {isEditing && (
                    <div className="flex space-x-4 mt-6">
                      <Button
                        onClick={handleSaveProfile}
                        loading={loading}
                        size="small"
                      >
                        <Save className="w-4 h-4 mr-2" />
                        Save Changes
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => setIsEditing(false)}
                        size="small"
                      >
                        <X className="w-4 h-4 mr-2" />
                        Cancel
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Dashboard Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card className="text-center group">
            <div className="p-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <Trophy className="w-6 h-6 text-white" />
              </div>
              <div className="text-2xl font-black text-gray-900 mb-1">{stats.assessmentsCompleted}</div>
              <div className="text-gray-600 text-sm">Assessments Completed</div>
            </div>
          </Card>

          <Card className="text-center group">
            <div className="p-4">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <Target className="w-6 h-6 text-white" />
              </div>
              <div className="text-2xl font-black text-gray-900 mb-1">{stats.careerMatches}</div>
              <div className="text-gray-600 text-sm">Career Matches</div>
            </div>
          </Card>

          <Card className="text-center group">
            <div className="p-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <Star className="w-6 h-6 text-white" />
              </div>
              <div className="text-2xl font-black text-gray-900 mb-1">{stats.skillsAcquired}</div>
              <div className="text-gray-600 text-sm">Skills Acquired</div>
            </div>
          </Card>

          <Card className="text-center group">
            <div className="p-4">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <div className="text-2xl font-black text-gray-900 mb-1">{stats.coursesCompleted}</div>
              <div className="text-gray-600 text-sm">Courses Completed</div>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Activity */}
          <div className="lg:col-span-2">
            <Card>
              <div className="p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  <TrendingUp className="w-6 h-6 text-accent mr-3" />
                  Recent Activity
                </h2>
                
                <div className="space-y-4">
                  {activities.map((activity) => {
                    const Icon = getActivityIcon(activity.type);
                    return (
                      <div key={activity.id} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-200">
                        <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900">{activity.title}</h3>
                          <p className="text-gray-600 text-sm">{activity.date}</p>
                          {activity.score && (
                            <div className="mt-2">
                              <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                                Score: {activity.score}%
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Card>
          </div>

          {/* Quick Actions & Profile Details */}
          <div className="space-y-8">
            {/* Quick Actions */}
            <Card>
              <div className="p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
                <div className="space-y-3">
                  <Button variant="primary" className="w-full justify-start">
                    <Target className="w-5 h-5 mr-3" />
                    Take Assessment
                  </Button>
                  <Button variant="secondary" className="w-full justify-start">
                    <BookOpen className="w-5 h-5 mr-3" />
                    Browse Courses
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Calendar className="w-5 h-5 mr-3" />
                    Schedule Counseling
                  </Button>
                </div>
              </div>
            </Card>

            {/* Profile Completion */}
            <Card>
              <div className="p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Profile Completion</h2>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Overall Progress</span>
                    <span className="font-bold text-accent">65%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div className="bg-gradient-to-r from-accent to-purple-500 h-3 rounded-full" style={{ width: '65%' }} />
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full" />
                      <span className="text-gray-600">Basic Info Complete</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full" />
                      <span className="text-gray-600">Skills Assessment Pending</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-gray-400 rounded-full" />
                      <span className="text-gray-600">Education Details Missing</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;