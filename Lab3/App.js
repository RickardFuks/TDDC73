//npx.cmd expo start --web

import React, { useState } from 'react';
import { // React Native components
  StyleSheet, // For styling the app
  Text, // For displaying text
  View, // For layout and grouping elements
  Image, // For displaying images
  TouchableOpacity, // For clickable buttons
  FlatList, // For displaying the repository list
  ScrollView, // For scrolling content       Diffrence between FlatList and ScrollView is that FlatList is optimized for large lists of data, 
  // while ScrollView is better suited for smaller amounts of content. FlatList only renders the items that are currently visible on the screen, 
  // while ScrollView renders all of its children at once. This can lead to performance issues if you have a large number of items in a ScrollView.
  ActivityIndicator, // For displaying a loading spinner
  Linking, // For opening URLs in the browser
} from 'react-native';

// Available programming languages and time periods
const languages = [ // array of programming languages
  'JavaScript',
  'Python',
  'TypeScript',
  'C++',
  'C#',
  'Java',
  'Kotlin',
  'Dart',
  //'Rust',
];

const periods = [ // array of time periods with two properties: label and days. Label is a string that describes the time period, 
// and days is a number that represents the number of days in that time period.
  { label: 'Last day', days: 1 },
  { label: 'Last 7 days', days: 7 },
  //{ label: 'Last 14 days', days: 14 },
  { label: 'Last 30 days', days: 30 },
  { label: 'Last year', days: 365 },
];

export default function App() {

  // State variables for the selected programming language and time period
  const [language, setLanguage] = useState('Python'); // Default language is Python "178"
  const [days, setDays] = useState(7);

  const [screen, setScreen] = useState('search'); 

  // Repository data
  const [repositories, setRepositories] = useState([]);
  const [selectedRepository, setSelectedRepository] = useState(null);

  // Network request status
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Calculate the starting date for the selected time period
  function getStartDate() {
    const date = new Date(); // Get the current date and time
    date.setUTCDate(date.getUTCDate() - days); // Subtract the number of days from the current date to get the starting date for the selected time period

    return date.toISOString().split('T')[0]; // Convert the date to ISO format and return only the date portion (YYYY-MM-DD)
  }

  // Fetch repositories from the GitHub REST API
  //async is a keyword that allows you to write asynchronous code in a more readable way. It allows you to use the await keyword inside the function, 
  // which pauses the execution of the function until the promise is resolved or rejected.
  async function fetchRepositories() { // Fetch repositories from the GitHub REST API based on the selected programming language and time period
    setLoading(true); // Show loading indicator
    setError(''); // Clear any previous errors
    setRepositories([]); // Clear any previous repositories
    setScreen('results'); // Switch to the results screen

    const startDate = getStartDate();

    // Construct the search query for the GitHub API using the selected programming language and starting date
    const query = `language:${language} created:>=${startDate}`;

    // Construct the GitHub API URL with the search query, sorting by stars in descending order, and limiting the results to 30 repositories
    const url =
      `https://api.github.com/search/repositories` +
      `?q=${encodeURIComponent(query)}` +
      `&sort=stars&order=desc&per_page=30`; //sort can change to"stars", "forks" or "updated" to sort by forks or last updated date
      //|
      //v

    try {// Start the network request
      // Wait for the HTTP response
      const response = await fetch(url); //response is the HTTP response object returned by the fetch() function

      // Check if the request was successful
      if (!response.ok) {
        throw new Error(`GitHub API error: ${response.status}`);// If the response is not OK, throw an error with the status code
      }

      // Parse the JSON response body
      const data = await response.json(); //await response.json() parses the JSON response body and returns a JavaScript object

      // Store the returned repositories in state
      setRepositories(data.items);// data.items contains the list of repositories returned by the GitHub API

    } catch (err) {
      // Display an error if the request fails
      setError(err.message);

    } finally {
      // Stop loading regardless of the result
      setLoading(false);
    }
  }

  // Select a repository and navigate to the details screen
  function openRepository(repository) { //we do not need a new api call to fetch the details of the selected repository because we already have all the necessary 
    //information from the previous API call that fetched the list of repositories.
    setSelectedRepository(repository); // Store the selected repository in state
    setScreen('details'); // Switch to the details screen "304"
  }

  // Render an individual repository in the result list
  function renderRepository({ item }) { // Render an individual repository in the result list. The item parameter is an object that contains the data for a single repository returned by the GitHub API.
    return (
      <TouchableOpacity
        style={styles.repositoryCard} // TouchableOpacity is a React Native component that wraps around other components and makes them touchable (clickable).
        onPress={() => openRepository(item)} // When the user taps on the repository card, the openRepository function is called with the selected repository as an argument
      >
        <Text style={styles.repositoryName}>
          {item.full_name}
        </Text>

        <Text style={styles.stat}>
          Issues: {item.open_issues_count}
        </Text>

        <Text style={styles.description}>
          {item.description || 'No description available.'}
        </Text>

        <View style={styles.statsRow}>
          <Text style={styles.stat}>
            ★ {item.stargazers_count}
          </Text>

          <Text style={styles.stat}>
            Forks: {item.forks_count}
          </Text>

          <Text style={styles.stat}>
            {item.language}
          </Text>
        </View>

        <Text style={styles.dateText}>
          Created: {item.created_at.split('T')[0]}
        </Text>
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          GitHub Trending
        </Text>

        <Text style={styles.headerSubtitle}>
          Discover popular repositories
        </Text>
      </View>


      {/* ================= SEARCH SCREEN ================= */}

      {screen === 'search' && ( // Display the search screen when the user is searching for repositories
        <ScrollView contentContainerStyle={styles.content}>

          <Text style={styles.title}>
            Find repositories
          </Text>

          <Text style={styles.label}>
            Programming language
          </Text>

          <View style={styles.options}>
            {languages.map((item) => (// Render a button for each programming language
              <TouchableOpacity
                key={item}
                style={[
                  styles.option,
                  language === item && styles.selectedOption, // Apply the selected style if the language is currently selected
                ]}
                onPress={() => setLanguage(item)} // Set the selected programming language when the button is pressed
              >
                <Text
                  style={[
                    styles.optionText,
                    language === item && styles.selectedOptionText,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.label}>
            Time period
          </Text>

          <View style={styles.options}>
            {periods.map((period) => (
              <TouchableOpacity
                key={period.days}
                style={[
                  styles.option,
                  days === period.days && styles.selectedOption,
                ]}
                onPress={() => setDays(period.days)}
              >
                <Text
                  style={[
                    styles.optionText,
                    days === period.days && styles.selectedOptionText,
                  ]}
                >
                  {period.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity // Button to fetch repositories based on the selected language and time period 
            style={styles.button}
            onPress={fetchRepositories} // Call the fetchRepositories function when the search button is pressed 65
            disabled={loading}
          >
            <Text style={styles.buttonText}>
              Search repositories
            </Text>
          </TouchableOpacity>

          <Text style={styles.infoText}>
            Repositories are filtered by creation date
            and sorted by their current number of stars.
          </Text>

        </ScrollView>
      )}


      {/* ================= RESULTS SCREEN ================= */}

      {screen === 'results' && ( // Display the results screen when the user has searched for repositories
        <View style={[styles.content, { flex: 1 }]}>

          <TouchableOpacity
            onPress={() => setScreen('search')}
            style={styles.backButton}
          >
            <Text style={styles.backText}>
              ← Back to search
            </Text>
          </TouchableOpacity>

          <Text style={styles.title}>
            {language} repositories
          </Text>

          <Text style={styles.infoText}>
            Last {days} days · Sorted by stars
          </Text>

          {/* Display loading indicator during the request */}
          {loading && (
            <ActivityIndicator
              size="large"
              color="#2563eb"
              style={styles.loadingIndicator}
            />
          )}

          {/* Display an error if the request failed */}
          {error !== '' && (
            <Text style={styles.errorText}>
              {error}
            </Text>
          )}

          {/* Display the repository list when loading is complete */}
          {!loading && error === '' && (
            <FlatList // FlatList is a performant interface for rendering lists of data in React Native. It only renders the items that are currently visible on the screen, which improves performance for large lists.
              style={{ flex: 1 }}
              data={repositories}
              keyExtractor={(item) => item.id.toString()}
              renderItem={renderRepository}// Render each repository using the renderRepository function
              ListEmptyComponent={
                <Text style={styles.infoText}>
                  No repositories found.
                </Text>
              }
            />
          )}

        </View>
      )}



      {screen === 'details' && selectedRepository && ( // Display the details screen when the user has selected a repository
        <ScrollView contentContainerStyle={styles.content}>

          <TouchableOpacity
            onPress={() => setScreen('results')}
            style={styles.backButton}
          >
            <Text style={styles.backText}>
              ← Back to repositories
            </Text>
          </TouchableOpacity>

          <Image
            source={{
              uri: selectedRepository.owner.avatar_url,
            }}
            style={styles.avatar}
          />

          <Text style={styles.title}>
            {selectedRepository.full_name}
          </Text>

          <Text style={styles.description}>
            {selectedRepository.description ||
              'No description available.'}
          </Text>

          <View style={styles.detailsCard}>

            <Text style={styles.detailText}>
              Owner: {selectedRepository.owner.login}
            </Text>

            <Text style={styles.detailText}>
              Language: {selectedRepository.language}
            </Text>

            <Text style={styles.detailText}>
              Stars: {selectedRepository.stargazers_count}
            </Text>

            <Text style={styles.detailText}>
              Forks: {selectedRepository.forks_count}
            </Text>

            <Text style={styles.detailText}>
              Open issues: {selectedRepository.open_issues_count}
            </Text>

            <Text style={styles.detailText}>
              Created: {selectedRepository.created_at.split('T')[0]}
            </Text>

            <Text style={styles.detailText}>
              Last updated: {selectedRepository.updated_at.split('T')[0]}
            </Text>

          </View>

          <TouchableOpacity
            style={styles.button}
            onPress={() =>
              Linking.openURL(selectedRepository.html_url)
            }
          >
            <Text style={styles.buttonText}>
              Open on GitHub
            </Text>
          </TouchableOpacity>

        </ScrollView>
      )}

    </View>
  );
}


// ================= STYLES =================

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#f1f5f9',
  },

  header: {
    backgroundColor: '#182535',
    paddingTop: 40,
    paddingBottom: 25,
    paddingHorizontal: 20,
    alignItems: 'center',
  },

  headerTitle: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
  },

  headerSubtitle: {
    color: '#b8c5d6',
    fontSize: 14,
    marginTop: 5,
  },

  content: {
    flexGrow: 1,
    width: '100%',
    maxWidth: 700,
    alignSelf: 'center',
    padding: 25,
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#182535',
    marginBottom: 15,
  },

  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#334155',
    marginTop: 15,
    marginBottom: 10,
  },

  options: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 15,
  },

  option: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 6,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },

  selectedOption: {
    backgroundColor: '#2563eb',
    borderColor: '#2563eb',
  },

  optionText: {
    color: '#334155',
    fontSize: 15,
  },

  selectedOptionText: {
    color: 'white',
  },

  button: {
    backgroundColor: '#2563eb',
    borderRadius: 6,
    padding: 15,
    alignItems: 'center',
    marginTop: 20,
  },

  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },

  infoText: {
    color: '#64748b',
    fontSize: 14,
    marginVertical: 15,
  },

  backButton: {
    marginBottom: 20,
  },

  backText: {
    color: '#2563eb',
    fontSize: 15,
    fontWeight: '500',
  },

  repositoryCard: {
    backgroundColor: 'white',
    padding: 18,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#dbe2ea',
    marginBottom: 12,
  },

  repositoryName: {
    color: '#2563eb',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  description: {
    color: '#475569',
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 12,
  },

  statsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 15,
    marginBottom: 10,
  },

  stat: {
    color: '#334155',
    fontSize: 14,
    fontWeight: '500',
  },

  dateText: {
    color: '#64748b',
    fontSize: 12,
  },

  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginBottom: 20,
  },

  detailsCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#dbe2ea',
    marginTop: 10,
  },

  detailText: {
    fontSize: 16,
    color: '#334155',
    marginBottom: 12,
  },

  loadingIndicator: {
    marginTop: 30,
  },

  errorText: {
    color: '#dc2626',
    fontSize: 16,
    marginTop: 20,
  },

});
