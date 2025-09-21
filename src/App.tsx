
import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Inbox, 
  BookOpen, 
  CheckSquare, 
  Users, 
  Settings, 
  LogOut,
  Search,
  Mail,
  Bell,
  Play,
  Heart,
  MoreHorizontal,
  ChevronRight,
  ChevronLeft,
  UserPlus
} from 'lucide-react';

function App() {
  const [searchValue, setSearchValue] = useState('');

  const sidebarItems = [
    { icon: LayoutDashboard, label: 'Dashboard', active: true },
    { icon: Inbox, label: 'Inbox' },
    { icon: BookOpen, label: 'Lesson' },
    { icon: CheckSquare, label: 'Task' },
    { icon: Users, label: 'Group' }
  ];

  const friends = [
    { name: 'Bolu Ayomide', status: 'Friend', avatar: '👨‍💼' },
    { name: 'Olabis Rachel', status: 'Old Friend', avatar: '👨‍🎨' },
    { name: 'Nissi Tosin', status: 'Friend', avatar: '👨‍💻' }
  ];

  const courses = [
    {
      category: 'UI/UX DESIGN',
      title: "Beginner's Guide to Becoming a Professional Front-End Developer",
      instructor: 'Samuel James',
      role: 'Mentor',
      image: '🎨',
      progress: '2/8 watched'
    },
    {
      category: 'UI/UX DESIGN', 
      title: 'Optimizing User Experience with the Best UI/UX Design',
      instructor: 'Tolu Ifeanyi',
      role: 'Mentor',
      image: '��',
      progress: '3/8 watched'
    },
    {
      category: 'BRANDING',
      title: 'Reviving and Refresh Company Image',
      instructor: 'Jason Taiwo',
      role: 'Mentor', 
      image: '🎯',
      progress: '6/12 watched'
    }
  ];

  const mentors = [
    { name: 'Jason Taiwo', role: 'Mentor', avatar: '👨‍🏫' },
    { name: 'Talu Ifeanyi', role: 'Mentor', avatar: '👨‍💼' },
    { name: 'Samuel James', role: 'Mentor', avatar: '👨‍🎓' }
  ];

  const progressData = [
    { period: '1-10 Aug', value: 30 },
    { period: '11-20 Aug', value: 45 },
    { period: '21-30 Aug', value: 60 }
  ];

  return (
    <div style={{
      display: 'flex',
      minHeight: '100vh',
      backgroundColor: '#f8fafc',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      {/* Left Sidebar */}
      <div style={{
        width: '280px',
        backgroundColor: 'white',
        padding: '20px',
        borderRight: '1px solid #e2e8f0',
        display: 'flex',
        flexDirection: 'column'
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '40px' }}>
          <div style={{
            width: '40px',
            height: '40px',
            backgroundColor: '#6366f1',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: '12px'
          }}>
            <span style={{ color: 'white', fontSize: '20px', fontWeight: 'bold' }}>C</span>
          </div>
          <span style={{ fontSize: '20px', fontWeight: '700', color: '#1e293b' }}>Shadams</span>
        </div>

        {/* Navigation */}
        <div style={{ marginBottom: '40px' }}>
          <div style={{ 
            fontSize: '12px', 
            fontWeight: '600', 
            color: '#64748b', 
            marginBottom: '20px',
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}>
            OVERVIEW
          </div>
          {sidebarItems.map((item, index) => (
            <div
              key={index}
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '12px 16px',
                borderRadius: '8px',
                marginBottom: '4px',
                cursor: 'pointer',
                backgroundColor: item.active ? '#6366f1' : 'transparent',
                color: item.active ? 'white' : '#64748b',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => {
                if (!item.active) {
                  e.currentTarget.style.backgroundColor = '#f1f5f9';
                }
              }}
              onMouseLeave={(e) => {
                if (!item.active) {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }
              }}
            >
              <item.icon size={20} style={{ marginRight: '12px' }} />
              <span style={{ fontWeight: '500' }}>{item.label}</span>
            </div>
          ))}
        </div>

        {/* Friends Section */}
        <div style={{ marginBottom: '40px' }}>
          <div style={{ 
            fontSize: '12px', 
            fontWeight: '600', 
            color: '#64748b', 
            marginBottom: '20px',
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}>
            FRIENDS
          </div>
          {friends.map((friend, index) => (
            <div key={index} style={{
              display: 'flex',
              alignItems: 'center',
              padding: '8px 16px',
              marginBottom: '8px',
              cursor: 'pointer',
              borderRadius: '8px',
              transition: 'background-color 0.2s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#f8fafc';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
            }}>
              <div style={{ fontSize: '24px', marginRight: '12px' }}>{friend.avatar}</div>
              <div>
                <div style={{ fontWeight: '500', color: '#1e293b', fontSize: '14px' }}>
                  {friend.name}
                </div>
                <div style={{ fontSize: '12px', color: '#64748b' }}>{friend.status}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Settings */}
        <div style={{ marginTop: 'auto' }}>
          <div style={{ 
            fontSize: '12px', 
            fontWeight: '600', 
            color: '#64748b', 
            marginBottom: '20px',
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}>
            SETTINGS
          </div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            padding: '12px 16px',
            borderRadius: '8px',
            cursor: 'pointer',
            color: '#64748b',
            marginBottom: '8px'
          }}>
            <Settings size={20} style={{ marginRight: '12px' }} />
            <span style={{ fontWeight: '500' }}>Setting</span>
          </div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            padding: '12px 16px',
            borderRadius: '8px',
            cursor: 'pointer',
            color: '#ef4444'
          }}>
            <LogOut size={20} style={{ marginRight: '12px' }} />
            <span style={{ fontWeight: '500' }}>Logout</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: '20px', overflow: 'auto' }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '30px'
        }}>
          <div style={{ position: 'relative', width: '400px' }}>
            <Search size={20} style={{
              position: 'absolute',
              left: '16px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: '#64748b'
            }} />
            <input
              type="text"
              placeholder="Search your course..."
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 16px 12px 48px',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                fontSize: '14px',
                outline: 'none'
              }}
            />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              backgroundColor: '#f1f5f9',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}>
              <Mail size={20} color="#64748b" />
            </div>
            <div style={{
              width: '40px',
              height: '40px',
              backgroundColor: '#f1f5f9',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}>
              <Bell size={20} color="#64748b" />
            </div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '4px',
              cursor: 'pointer'
            }}>
              <div style={{
                width: '40px',
                height: '40px',
                backgroundColor: '#6366f1',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <span style={{ color: 'white', fontSize: '16px', fontWeight: 'bold' }}>JS</span>
              </div>
              <span style={{ fontWeight: '500', color: '#1e293b' }}>Jeremiah Shadams</span>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '20px' }}>
          {/* Main Content Area */}
          <div style={{ flex: 1 }}>
            {/* Hero Banner */}
            <div style={{
              background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
              borderRadius: '16px',
              padding: '40px',
              color: 'white',
              marginBottom: '30px',
              position: 'relative',
              overflow: 'hidden'
            }}>
              <div style={{ position: 'relative', zIndex: 2 }}>
                <div style={{
                  fontSize: '12px',
                  fontWeight: '600',
                  marginBottom: '16px',
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  opacity: 0.9
                }}>
                  ONLINE Shadams
                </div>
                <h1 style={{
                  fontSize: '36px',
                  fontWeight: '700',
                  marginBottom: '24px',
                  lineHeight: '1.2',
                  margin: '0 0 24px 0'
                }}>
                  Sharpen Your Skills with<br />
                  Professional Online Shadams
                </h1>
                <button style={{
                  backgroundColor: '#1e293b',
                  color: 'white',
                  border: 'none',
                  padding: '12px 24px',
                  borderRadius: '50px',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  Join Now
                  <ChevronRight size={16} />
                </button>
              </div>
              <div style={{
                position: 'absolute',
                right: '-20px',
                top: '20px',
                width: '200px',
                height: '120px',
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '8px',
                transform: 'rotate(15deg)'
              }} />
            </div>

            {/* Progress Cards */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '20px',
              marginBottom: '30px'
            }}>
              <div style={{
                backgroundColor: 'white',
                borderRadius: '12px',
                padding: '24px',
                border: '1px solid #e2e8f0'
              }}>
                <div style={{ fontSize: '24px', marginBottom: '8px' }}>✨</div>
                <div style={{ color: '#64748b', fontSize: '12px', marginBottom: '4px' }}>2/8 watched</div>
                <div style={{ fontWeight: '600', color: '#1e293b' }}>UI/UX Design</div>
              </div>
              <div style={{
                backgroundColor: 'white',
                borderRadius: '12px',
                padding: '24px',
                border: '1px solid #e2e8f0'
              }}>
                <div style={{ fontSize: '24px', marginBottom: '8px' }}>🏠</div>
                <div style={{ color: '#64748b', fontSize: '12px', marginBottom: '4px' }}>3/8 watched</div>
                <div style={{ fontWeight: '600', color: '#1e293b' }}>Branding</div>
              </div>
              <div style={{
                backgroundColor: 'white',
                borderRadius: '12px',
                padding: '24px',
                border: '1px solid #e2e8f0'
              }}>
                <div style={{ fontSize: '24px', marginBottom: '8px' }}>💻</div>
                <div style={{ color: '#64748b', fontSize: '12px', marginBottom: '4px' }}>6/12 watched</div>
                <div style={{ fontWeight: '600', color: '#1e293b' }}>FrontEnd</div>
              </div>
            </div>

            {/* Continue Watching */}
            <div style={{
              backgroundColor: 'white',
              borderRadius: '12px',
              padding: '24px',
              border: '1px solid #e2e8f0',
              marginBottom: '30px'
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '24px'
              }}>
                <h2 style={{ margin: 0, fontWeight: '600', color: '#1e293b' }}>Continue Watching</h2>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    border: '1px solid #e2e8f0',
                    backgroundColor: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer'
                  }}>
                    <ChevronLeft size={16} color="#64748b" />
                  </button>
                  <button style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    border: '1px solid #e2e8f0',
                    backgroundColor: '#6366f1',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer'
                  }}>
                    <ChevronRight size={16} color="white" />
                  </button>
                </div>
              </div>
              
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '20px'
              }}>
                {courses.map((course, index) => (
                  <div key={index} style={{
                    borderRadius: '12px',
                    overflow: 'hidden',
                    border: '1px solid #e2e8f0'
                  }}>
                    <div style={{
                      height: '160px',
                      background: `linear-gradient(45deg, ${index === 0 ? '#f59e0b, #f97316' : index === 1 ? '#6366f1, #8b5cf6' : '#10b981, #059669'})`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '48px',
                      position: 'relative'
                    }}>
                      {course.image}
                      <button style={{
                        position: 'absolute',
                        top: '12px',
                        right: '12px',
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        backgroundColor: 'rgba(255, 255, 255, 0.2)',
                        border: 'none',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer'
                      }}>
                        <Heart size={16} color="white" />
                      </button>
                    </div>
                    <div style={{ padding: '16px' }}>
                      <div style={{
                        fontSize: '10px',
                        fontWeight: '600',
                        color: index === 0 ? '#f59e0b' : index === 1 ? '#6366f1' : '#10b981',
                        marginBottom: '8px',
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px'
                      }}>
                        {course.category}
                      </div>
                      <h3 style={{
                        margin: '0 0 12px 0',
                        fontSize: '14px',
                        fontWeight: '600',
                        color: '#1e293b',
                        lineHeight: '1.4'
                      }}>
                        {course.title}
                      </h3>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                      }}>
                        <div style={{
                          width: '24px',
                          height: '24px',
                          borderRadius: '50%',
                          backgroundColor: '#f1f5f9',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '12px'
                        }}>
                          👨‍🏫
                        </div>
                        <div>
                          <div style={{ fontSize: '12px', fontWeight: '500', color: '#1e293b' }}>
                            {course.instructor}
                          </div>
                          <div style={{ fontSize: '10px', color: '#64748b' }}>{course.role}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Your Lesson */}
            <div style={{
              backgroundColor: 'white',
              borderRadius: '12px',
              padding: '24px',
              border: '1px solid #e2e8f0'
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '20px'
              }}>
                <h2 style={{ margin: 0, fontWeight: '600', color: '#1e293b' }}>Your Lesson</h2>
                <a href="#" style={{
                  color: '#6366f1',
                  textDecoration: 'none',
                  fontSize: '14px',
                  fontWeight: '500'
                }}>See all</a>
              </div>
              
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'auto 1fr auto auto auto',
                gap: '16px',
                alignItems: 'center',
                padding: '16px 0',
                borderBottom: '1px solid #f1f5f9'
              }}>
                <div style={{ fontSize: '10px', color: '#64748b', fontWeight: '600' }}>MENTOR</div>
                <div style={{ fontSize: '10px', color: '#64748b', fontWeight: '600' }}>TYPE</div>
                <div style={{ fontSize: '10px', color: '#64748b', fontWeight: '600' }}>DESC</div>
                <div style={{ fontSize: '10px', color: '#64748b', fontWeight: '600' }}>ACTION</div>
                <div></div>
              </div>
              
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'auto 1fr auto auto auto',
                gap: '16px',
                alignItems: 'center',
                padding: '16px 0'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    backgroundColor: '#f1f5f9',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    👨‍🏫
                  </div>
                  <div>
                    <div style={{ fontWeight: '500', fontSize: '14px' }}>Tolu Ifeyin</div>
                    <div style={{ color: '#64748b', fontSize: '12px' }}>7/16/2004</div>
                  </div>
                </div>
                <div>
                  <span style={{
                    backgroundColor: '#ede9fe',
                    color: '#6366f1',
                    padding: '4px 8px',
                    borderRadius: '4px',
                    fontSize: '10px',
                    fontWeight: '600'
                  }}>
                    UI/UX DESIGN
                  </span>
                </div>
                <div style={{ fontSize: '14px', color: '#1e293b' }}>
                  Understand Of UI/UX Design
                </div>
                <div>
                  <button style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    backgroundColor: '#6366f1',
                    border: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer'
                  }}>
                    <Play size={14} color="white" />
                  </button>
                </div>
                <div>
                  <MoreHorizontal size={16} color="#64748b" style={{ cursor: 'pointer' }} />
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div style={{ width: '320px' }}>
            {/* Statistic */}
            <div style={{
              backgroundColor: 'white',
              borderRadius: '12px',
              padding: '24px',
              border: '1px solid #e2e8f0',
              marginBottom: '20px'
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '20px'
              }}>
                <h3 style={{ margin: 0, fontWeight: '600', color: '#1e293b' }}>Statistic</h3>
                <MoreHorizontal size={16} color="#64748b" style={{ cursor: 'pointer' }} />
              </div>
              
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                marginBottom: '20px'
              }}>
                <div style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative'
                }}>
                  <span style={{ color: 'white', fontSize: '16px', fontWeight: 'bold' }}>JR</span>
                  <div style={{
                    position: 'absolute',
                    top: '-4px',
                    right: '-4px',
                    backgroundColor: '#22c55e',
                    color: 'white',
                    borderRadius: '12px',
                    padding: '2px 6px',
                    fontSize: '10px',
                    fontWeight: '600'
                  }}>
                    39%
                  </div>
                </div>
                <div>
                  <h4 style={{ margin: '0 0 4px 0', fontWeight: '600', color: '#1e293b' }}>
                    Good Morning Jeremiah🔥
                  </h4>
                  <p style={{ margin: 0, color: '#64748b', fontSize: '14px' }}>
                    Continue your learning to achieve your target!
                  </p>
                </div>
              </div>
              
              <div style={{ marginBottom: '20px' }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'end',
                  height: '80px',
                  gap: '8px'
                }}>
                  {progressData.map((item, index) => (
                    <div key={index} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <div style={{
                        width: '40px',
                        height: `${item.value}px`,
                        backgroundColor: index === progressData.length - 1 ? '#6366f1' : '#e2e8f0',
                        borderRadius: '4px',
                        marginBottom: '8px'
                      }} />
                      <span style={{ fontSize: '10px', color: '#64748b' }}>{item.period}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Your mentor */}
            <div style={{
              backgroundColor: 'white',
              borderRadius: '12px',
              padding: '24px',
              border: '1px solid #e2e8f0'
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '20px'
              }}>
                <h3 style={{ margin: 0, fontWeight: '600', color: '#1e293b' }}>Your mentor</h3>
                <UserPlus size={16} color="#64748b" style={{ cursor: 'pointer' }} />
              </div>
              
              {mentors.map((mentor, index) => (
                <div key={index} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '12px 0',
                  borderBottom: index < mentors.length - 1 ? '1px solid #f1f5f9' : 'none'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      backgroundColor: '#f1f5f9',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '20px'
                    }}>
                      {mentor.avatar}
                    </div>
                    <div>
                      <div style={{ fontWeight: '500', fontSize: '14px', color: '#1e293b' }}>
                        {mentor.name}
                      </div>
                      <div style={{ fontSize: '12px', color: '#64748b' }}>{mentor.role}</div>
                    </div>
                  </div>
                  <button style={{
                    padding: '6px 12px',
                    backgroundColor: '#f8fafc',
                    border: '1px solid #e2e8f0',
                    borderRadius: '6px',
                    fontSize: '12px',
                    fontWeight: '500',
                    cursor: 'pointer',
                    color: '#1e293b'
                  }}>
                    Follow
                  </button>
                </div>
              ))}
              
              <div style={{ textAlign: 'center', marginTop: '16px' }}>
                <a href="#" style={{
                  color: '#6366f1',
                  textDecoration: 'none',
                  fontSize: '14px',
                  fontWeight: '500'
                }}>See All</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
