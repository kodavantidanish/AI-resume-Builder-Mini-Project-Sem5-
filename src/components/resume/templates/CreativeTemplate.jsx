import React, { useState } from 'react';
import { Palette } from 'lucide-react';

const colorThemes = {
  sunset: {
    name: 'Sunset',
    gradient: 'from-pink-600 to-orange-600',
    accent: 'pink-600',
    border: 'pink-300',
  },
  ocean: {
    name: 'Ocean',
    gradient: 'from-blue-600 to-cyan-600',
    accent: 'blue-600',
    border: 'blue-300',
  },
  forest: {
    name: 'Forest',
    gradient: 'from-green-600 to-teal-600',
    accent: 'green-600',
    border: 'green-300',
  },
  royal: {
    name: 'Royal',
    gradient: 'from-purple-600 to-indigo-600',
    accent: 'purple-600',
    border: 'purple-300',
  },
  ember: {
    name: 'Ember',
    gradient: 'from-red-600 to-orange-700',
    accent: 'red-600',
    border: 'red-300',
  },
  midnight: {
    name: 'Midnight',
    gradient: 'from-slate-700 to-gray-900',
    accent: 'slate-700',
    border: 'slate-400',
  },
};

const CreativeTemplate = ({ data, selectedTheme, onThemeChange }) => {
  const { personalInfo, experience, education, skills, projects } = data;
  const [showThemePicker, setShowThemePicker] = useState(false);
  const [internalTheme, setInternalTheme] = useState('sunset');

  const currentThemeKey = selectedTheme || internalTheme;
  const currentTheme = colorThemes[currentThemeKey];

  const handleThemeChange = (themeKey) => {
    setInternalTheme(themeKey);
    if (onThemeChange) {
      onThemeChange(themeKey);
    }
    setShowThemePicker(false);
  };

  return (
    <div>
      {/* Theme Picker Button */}
      <div className="mb-4">
        <button
          onClick={() => setShowThemePicker(!showThemePicker)}
          className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg shadow hover:shadow-md transition-shadow border border-gray-200"
        >
          <Palette size={18} />
          <span className="text-sm font-medium">Change Theme</span>
        </button>
        
        {showThemePicker && (
          <div className="mt-2 bg-white p-4 rounded-lg shadow-lg flex flex-wrap gap-3 border border-gray-200">
            {Object.entries(colorThemes).map(([key, t]) => (
              <button
                key={key}
                onClick={() => handleThemeChange(key)}
                className={`px-4 py-2 rounded-lg bg-gradient-to-r ${t.gradient} text-white text-sm font-medium hover:scale-105 transition-transform shadow ${
                  currentThemeKey === key ? 'ring-2 ring-offset-2 ring-gray-400' : ''
                }`}
              >
                {t.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Resume Template */}
      <div className="flex shadow-xl">
        {/* Sidebar */}
        <div className={`w-1/3 bg-gradient-to-br ${currentTheme.gradient} text-white p-6`}>
          <div className="mb-6">
            <div className="w-24 h-24 bg-white/20 rounded-full mx-auto mb-4"></div>
            <h1 className="text-2xl font-bold text-center mb-1">
              {personalInfo.fullName || 'Your Name'}
            </h1>
            <p className="text-sm text-center opacity-90">
              {personalInfo.title || 'Professional Title'}
            </p>
          </div>

          <div className="space-y-4 text-sm">
            {personalInfo.email && (
              <div>
                <h3 className="font-semibold mb-1">Email</h3>
                <p className="opacity-90">{personalInfo.email}</p>
              </div>
            )}
            {personalInfo.phone && (
              <div>
                <h3 className="font-semibold mb-1">Phone</h3>
                <p className="opacity-90">{personalInfo.phone}</p>
              </div>
            )}
            {personalInfo.location && (
              <div>
                <h3 className="font-semibold mb-1">Location</h3>
                <p className="opacity-90">{personalInfo.location}</p>
              </div>
            )}
          </div>

          {/* Skills in Sidebar */}
          {skills.length > 0 && (
            <div className="mt-6">
              <h2 className="text-lg font-bold mb-3">Skills</h2>
              <div className="space-y-2">
                {skills.map((skill) => (
                  <div key={skill.id} className="bg-white/20 rounded px-3 py-1 text-sm">
                    {skill.name}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Main Content */}
        <div className="w-2/3 p-8 text-gray-800 bg-white">
          {/* Summary */}
          {personalInfo.summary && (
            <div className="mb-6">
              <h2 className={`text-2xl font-bold mb-3 ${
                currentThemeKey === 'sunset' ? 'text-pink-600' :
                currentThemeKey === 'ocean' ? 'text-blue-600' :
                currentThemeKey === 'forest' ? 'text-green-600' :
                currentThemeKey === 'royal' ? 'text-purple-600' :
                currentThemeKey === 'ember' ? 'text-red-600' :
                'text-slate-700'
              }`}>About Me</h2>
              <p className="text-sm text-gray-700 leading-relaxed">{personalInfo.summary}</p>
            </div>
          )}

          {/* Experience */}
          {experience.length > 0 && (
            <div className="mb-6">
              <h2 className={`text-2xl font-bold mb-3 ${
                currentThemeKey === 'sunset' ? 'text-pink-600' :
                currentThemeKey === 'ocean' ? 'text-blue-600' :
                currentThemeKey === 'forest' ? 'text-green-600' :
                currentThemeKey === 'royal' ? 'text-purple-600' :
                currentThemeKey === 'ember' ? 'text-red-600' :
                'text-slate-700'
              }`}>Experience</h2>
              {experience.map((exp) => (
                <div key={exp.id} className={`mb-4 pl-4 border-l-2 ${
                  currentThemeKey === 'sunset' ? 'border-pink-300' :
                  currentThemeKey === 'ocean' ? 'border-blue-300' :
                  currentThemeKey === 'forest' ? 'border-green-300' :
                  currentThemeKey === 'royal' ? 'border-purple-300' :
                  currentThemeKey === 'ember' ? 'border-red-300' :
                  'border-slate-400'
                }`}>
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-gray-900">{exp.title}</h3>
                    <span className="text-xs text-gray-600">
                      {exp.startDate} - {exp.endDate}
                    </span>
                  </div>
                  <p className={`text-sm mb-2 ${
                    currentThemeKey === 'sunset' ? 'text-pink-600' :
                    currentThemeKey === 'ocean' ? 'text-blue-600' :
                    currentThemeKey === 'forest' ? 'text-green-600' :
                    currentThemeKey === 'royal' ? 'text-purple-600' :
                    currentThemeKey === 'ember' ? 'text-red-600' :
                    'text-slate-700'
                  }`}>{exp.company}</p>
                  <p className="text-sm text-gray-700 leading-relaxed">{exp.description}</p>
                </div>
              ))}
            </div>
          )}

          {/* Education */}
          {education.length > 0 && (
            <div className="mb-6">
              <h2 className={`text-2xl font-bold mb-3 ${
                currentThemeKey === 'sunset' ? 'text-pink-600' :
                currentThemeKey === 'ocean' ? 'text-blue-600' :
                currentThemeKey === 'forest' ? 'text-green-600' :
                currentThemeKey === 'royal' ? 'text-purple-600' :
                currentThemeKey === 'ember' ? 'text-red-600' :
                'text-slate-700'
              }`}>Education</h2>
              {education.map((edu) => (
                <div key={edu.id} className={`mb-3 pl-4 border-l-2 ${
                  currentThemeKey === 'sunset' ? 'border-pink-300' :
                  currentThemeKey === 'ocean' ? 'border-blue-300' :
                  currentThemeKey === 'forest' ? 'border-green-300' :
                  currentThemeKey === 'royal' ? 'border-purple-300' :
                  currentThemeKey === 'ember' ? 'border-red-300' :
                  'border-slate-400'
                }`}>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-gray-900">{edu.degree}</h3>
                      <p className={`text-sm ${
                        currentThemeKey === 'sunset' ? 'text-pink-600' :
                        currentThemeKey === 'ocean' ? 'text-blue-600' :
                        currentThemeKey === 'forest' ? 'text-green-600' :
                        currentThemeKey === 'royal' ? 'text-purple-600' :
                        currentThemeKey === 'ember' ? 'text-red-600' :
                        'text-slate-700'
                      }`}>{edu.institution}</p>
                    </div>
                    <span className="text-xs text-gray-600">{edu.graduationDate}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Projects */}
          {projects.length > 0 && (
            <div className="mb-6">
              <h2 className={`text-2xl font-bold mb-3 ${
                currentThemeKey === 'sunset' ? 'text-pink-600' :
                currentThemeKey === 'ocean' ? 'text-blue-600' :
                currentThemeKey === 'forest' ? 'text-green-600' :
                currentThemeKey === 'royal' ? 'text-purple-600' :
                currentThemeKey === 'ember' ? 'text-red-600' :
                'text-slate-700'
              }`}>Projects</h2>
              {projects.map((project) => (
                <div key={project.id} className={`mb-3 pl-4 border-l-2 ${
                  currentThemeKey === 'sunset' ? 'border-pink-300' :
                  currentThemeKey === 'ocean' ? 'border-blue-300' :
                  currentThemeKey === 'forest' ? 'border-green-300' :
                  currentThemeKey === 'royal' ? 'border-purple-300' :
                  currentThemeKey === 'ember' ? 'border-red-300' :
                  'border-slate-400'
                }`}>
                  <h3 className="font-bold text-gray-900">{project.name}</h3>
                  <p className="text-sm text-gray-700">{project.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CreativeTemplate;