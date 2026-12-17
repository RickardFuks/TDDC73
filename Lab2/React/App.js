import React, { useState, useRef } from 'react';
import { StyleSheet, Text, View, Image, TextInput, TouchableOpacity, Animated } from 'react-native';

export default function App() {
  const [cardNumber, setCardNumber] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [expirationMonth, setExpirationMonth] = useState('');
  const [expirationYear, setExpirationYear] = useState('');
  const [cvv, setCvv] = useState('');
  const cardType = getCardType(cardNumber); // Determine card type based on card number 4 51 34 37 6011 9792
  const flipAnimation = useRef(new Animated.Value(0)).current;

  const frontRotation = flipAnimation.interpolate({ // Interpolate the rotation value for the front of the card
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  const backRotation = flipAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: ['180deg', '360deg'],
  });

  function flipCard(showBack) { // Animate the card flip based on the showBack parameter
    Animated.timing(flipAnimation, {
      toValue: showBack ? 1 : 0,
      duration: 500,
      useNativeDriver: false,
    }).start();
  }

  // Function to handle card number input and update state
  //__________________FUNCTIONS__________________________
  function handleCardNumberChange(text) { // Remove non-digit characters from the input
    const digits = text.replace(/\D/g, '');

    const type = getCardType(digits);
    const maxLength = type === 'amex' ? 15 : 16;

    setCardNumber(digits.slice(0, maxLength));
    setCvv(previous => previous.slice(0, type === 'amex' ? 4 : 3)); // Adjust CVV length based on card type
  }

  function handleMonthChange(text) {// Remove non-digit characters from the input
    const digits = text.replace(/\D/g, '').slice(0, 2);

    if (Number(digits) <= 12) {
      setExpirationMonth(digits);
    }
  }

  function handleMonthBlur() { // Pad the month with leading zero if necessary
    if (Number(expirationMonth) === 0) {
      setExpirationMonth('');
    } else {
      setExpirationMonth(expirationMonth.padStart(2, '0'));
    }
  }

  function handleYearChange(text) { // Remove non-digit characters from the input
    const digits = text.replace(/\D/g, '').slice(0, 2);

    setExpirationYear(digits);
  }

  function handleCvvChange(text) { // Remove non-digit characters from the input
    const digits = text.replace(/\D/g, '');
    const maxLength = cardType === 'amex' ? 4 : 3;

    setCvv(digits.slice(0, maxLength));
  }

  return (
    <View style={styles.container}>

      <View style={styles.formContainer}>

        <View style={styles.card}>

          {/* Front side */}
          <Animated.View
            style={[
              styles.cardFace,
              {
                transform: [
                  { perspective: 1000 },
                  { rotateY: frontRotation }
                ]
              }
            ]}
          >

            <Image
              source={require('./assets/images/6.jpeg')}
              style={styles.cardBackground}
            />

            <View style={styles.cardHeader}>

              <Image
                source={require('./assets/images/chip.png')}
                style={styles.chip}
              />

              <Image
                source={cardLogos[cardType]}
                style={styles.cardType}
              />

            </View>

            <Text style={styles.cardNumber}>
              {formatCardNumber(cardNumber, cardType)}
            </Text>

            <View style={styles.cardFooter}>

              <View>
                <Text style={styles.cardLabel}>Card Holder</Text>
                <Text style={styles.cardValue}>
                  {cardHolder.toUpperCase() || 'FULL NAME'}
                </Text>
              </View>

              <View>
                <Text style={styles.cardLabel}>Expires</Text>
                <Text style={styles.cardValue}>
                  {expirationMonth || 'MM'}/{expirationYear || 'YY'}
                </Text>
              </View>

            </View>

          </Animated.View>

          {/* Back side */}
          <Animated.View
            style={[
              styles.cardFace,
              styles.cardBack,
              {
                transform: [
                  { perspective: 1000 },
                  { rotateY: backRotation }
                ]
              }
            ]}
          >

            <Image
              source={require('./assets/images/6.jpeg')}
              style={styles.cardBackground}
            />

            <View style={styles.magneticStripe} />

            <View style={styles.cvvContainer}>

              <Text style={styles.cvvLabel}>CVV</Text>

              <View style={styles.signatureStrip}>
                <Text style={styles.cvvValue}>
                  {'*'.repeat(cvv.length)}
                </Text>
              </View>

            </View>

            <Image
              source={cardLogos[cardType]}
              style={styles.backLogo}
            />

          </Animated.View>

        </View>

        <View style={styles.form}>

          <Text style={styles.inputLabel}>Card Number</Text>
          <TextInput
            style={styles.input}
            value={cardNumber}
            onChangeText={handleCardNumberChange}
            keyboardType="numeric"
          />

          <Text style={styles.inputLabel}>Card Holder</Text>
          <TextInput
            style={styles.input}
            value={cardHolder}
            onChangeText={setCardHolder}
            maxLength={25}
          />

          <View style={styles.formRow}>

            <View style={styles.expirationSection}>
              <Text style={styles.inputLabel}>Expiration Date</Text>

              <View style={styles.expirationRow}>
                <TextInput
                  style={[styles.input, styles.dateInput]}
                  placeholder="MM"
                  value={expirationMonth}
                  onChangeText={handleMonthChange}
                  onBlur={handleMonthBlur}
                  keyboardType="numeric"
                />

                <TextInput
                  style={[styles.input, styles.dateInput]}
                  placeholder="YY"
                  value={expirationYear}
                  onChangeText={handleYearChange}
                  keyboardType="numeric"
                />
              </View>
            </View>

            <View style={styles.cvvSection}>
              <Text style={styles.inputLabel}>CVV</Text>
              <TextInput
                style={styles.input}
                value={cvv}
                onChangeText={handleCvvChange}
                keyboardType="numeric"
                onFocus={() => flipCard(true)}
                onBlur={() => flipCard(false)}
              />

            </View>

          </View>

          <TouchableOpacity style={styles.submitButton}>
            <Text style={styles.submitText}>Submit</Text>
          </TouchableOpacity>

        </View>

      </View>

    </View>
  );
}

function getCardType(number) {
  if (/^4/.test(number)) {
    return 'visa';
  }

  if (/^(34|37)/.test(number)) {
    return 'amex';
  }

  if (/^5[1-5]/.test(number)) {
    return 'mastercard';
  }

  if (/^6011/.test(number)) {
    return 'discover';
  }

  if (/^9792/.test(number)) {
    return 'troy';
  }

  return 'visa';
}



function formatCardNumber(number, cardType) {
  const pattern = cardType === 'amex'
    ? '#### ###### #####'
    : '#### #### #### ####';

  let index = 0;

  return pattern.replace(/#/g, () => {
    return number[index++] || '#';
  });
}


const cardLogos = {
  visa: require('./assets/images/visa.png'),
  mastercard: require('./assets/images/mastercard.png'),
  amex: require('./assets/images/amex.png'),
  discover: require('./assets/images/discover.png'),
  troy: require('./assets/images/troy.png'),
};

// Styles________________________
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ddeefc',
    justifyContent: 'center',
    alignItems: 'center',
  },

  formContainer: {
    position: 'relative',
    backgroundColor: 'white',
    width: '90%',
    maxWidth: 570,
    minHeight: 450,
    borderRadius: 12,
    padding: 30,
    paddingTop: 140,
    alignItems: 'center',
  },

  card: {
    position: 'absolute',
    top: -100,
    width: '85%',
    maxWidth: 430,
    height: 240,
    zIndex: 1,
  },

  cardText: {
    color: 'white',
    fontSize: 24,
  },

  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  chip: {
    width: 60,
    height: 45,
    resizeMode: 'contain',
  },

  cardType: {
    width: 85,
    height: 45,
    resizeMode: 'contain',
  },

  cardNumber: {
    color: 'white',
    fontSize: 25,
    textAlign: 'center',
    letterSpacing: 2,
  },

  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  cardLabel: {
    color: '#b9c9d8',
    fontSize: 13,
  },

  cardValue: {
    color: 'white',
    fontSize: 18,
    marginTop: 5,
  },

  cardBackground: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    top: 0,
    left: 0,
    borderRadius: 15,
    resizeMode: 'cover',
  },

  form: {
    width: '100%',
    marginTop: 25,
  },

  inputLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#24354c',
    marginBottom: 5,
  },

  input: {
    borderWidth: 1,
    borderColor: '#ced6e0',
    borderRadius: 5,
    height: 45,
    paddingHorizontal: 15,
    fontSize: 16,
    marginBottom: 20,
  },

  formRow: {
    flexDirection: 'row',
    gap: 20,
  },

  expirationSection: {
    flex: 2,
  },

  expirationRow: {
    flexDirection: 'row',
    gap: 10,
  },

  dateInput: {
    flex: 1,
    minWidth: 0,
  },

  cvvSection: {
    flex: 1,
  },

  submitButton: {
    backgroundColor: '#2364d2',
    borderRadius: 5,
    padding: 15,
    alignItems: 'center',
  },

  submitText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '500',
  },

  cardFace: {
  position: 'absolute',
  width: '100%',
  height: '100%',
  backgroundColor: '#24354c',
  borderRadius: 15,
  padding: 25,
  justifyContent: 'space-between',
  backfaceVisibility: 'hidden',
  overflow: 'hidden',
},

cardBack: {
  paddingHorizontal: 0,
},

magneticStripe: {
  width: '100%',
  height: 50,
  backgroundColor: '#111111',
},

cvvContainer: {
  marginHorizontal: 20,
},

cvvLabel: {
  color: 'white',
  textAlign: 'right',
  marginBottom: 5,
},

signatureStrip: {
  height: 40,
  backgroundColor: 'white',
  borderRadius: 4,
  justifyContent: 'center',
  alignItems: 'flex-end',
  paddingHorizontal: 15,
},

cvvValue: {
  color: '#24354c',
  fontSize: 20,
  letterSpacing: 3,
},

backLogo: {
  width: 85,
  height: 40,
  resizeMode: 'contain',
  alignSelf: 'flex-end',
  marginRight: 20,
},

});