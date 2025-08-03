import React, { useState, createContext, useContext } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  ScrollView, 
  StyleSheet,
  Alert 
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

const Tab = createBottomTabNavigator();

// Create a context to share form fields between tabs
const FormContext = createContext();

const FormProvider = ({ children }) => {
  const [formFields, setFormFields] = useState([]);
  
  return (
    <FormContext.Provider value={{ formFields, setFormFields }}>
      {children}
    </FormContext.Provider>
  );
};

const useFormContext = () => {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error('useFormContext must be used within a FormProvider');
  }
  return context;
};

// First Tab - Form Field Creator
const FormCreator = ({ navigation }) => {
  const { formFields, setFormFields } = useFormContext();
  const [fieldName, setFieldName] = useState('');

  const addFormField = () => {
    if (fieldName.trim() === '') {
      Alert.alert('Error', 'Please enter a field name');
      return;
    }
    
    const newField = {
      id: Date.now().toString(),
      name: fieldName.trim(),
      type: 'text' // You can extend this to support different field types
    };
    
    setFormFields([...formFields, newField]);
    setFieldName('');
  };

  const removeFormField = (id) => {
    setFormFields(formFields.filter(field => field.id !== id));
  };

  const saveForm = () => {
    if (formFields.length === 0) {
      Alert.alert('Error', 'Please add at least one form field');
      return;
    }
    
    Alert.alert('Success', 'Form fields saved! Switch to the second tab to see the dynamic form.');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Dynamic Form Fields</Text>
      
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.textInput}
          placeholder="Enter field name"
          value={fieldName}
          onChangeText={setFieldName}
        />
        <TouchableOpacity style={styles.addButton} onPress={addFormField}>
          <Text style={styles.buttonText}>+</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.fieldsList}>
        {formFields.map((field) => (
          <View key={field.id} style={styles.fieldItem}>
            <Text style={styles.fieldName}>{field.name}</Text>
            <TouchableOpacity 
              style={styles.removeButton}
              onPress={() => removeFormField(field.id)}
            >
              <Text style={styles.removeButtonText}>×</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>

      <TouchableOpacity style={styles.saveButton} onPress={saveForm}>
        <Text style={styles.saveButtonText}>Save Form</Text>
      </TouchableOpacity>
    </View>
  );
};

// Second Tab - Dynamic Form Display
const DynamicForm = () => {
  const { formFields } = useFormContext();
  const [formData, setFormData] = useState({});

  const handleInputChange = (fieldName, value) => {
    setFormData({
      ...formData,
      [fieldName]: value
    });
  };

  const submitForm = () => {
    console.log('Form Data:', formData);
    Alert.alert('Form Submitted', 'Check console for form data');
  };

  const renderFormFields = () => {
    if (formFields.length === 0) {
      return (
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateText}>
            No form fields created yet. Go to the first tab to create form fields.
          </Text>
        </View>
      );
    }

    return formFields.map((field) => (
      <View key={field.id} style={styles.formField}>
        <Text style={styles.fieldLabel}>{field.name}</Text>
        <TextInput
          style={styles.formInput}
          placeholder={`Enter ${field.name}`}
          value={formData[field.name] || ''}
          onChangeText={(value) => handleInputChange(field.name, value)}
        />
      </View>
    ));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dynamic Form</Text>
      
      <ScrollView style={styles.formContainer}>
        {renderFormFields()}
      </ScrollView>

      {formFields.length > 0 && (
        <TouchableOpacity style={styles.submitButton} onPress={submitForm}>
          <Text style={styles.submitButtonText}>Submit Form</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const App = () => {
  return (
    <FormProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            tabBarActiveTintColor: '#007AFF',
            tabBarInactiveTintColor: 'gray',
            headerStyle: {
              backgroundColor: '#007AFF',
            },
            headerTintColor: '#fff',
          }}
        >
          <Tab.Screen 
            name="FormCreator" 
            component={FormCreator}
            options={{
              title: 'Create Fields',
              tabBarLabel: 'Create Fields'
            }}
          />
          <Tab.Screen 
            name="DynamicForm" 
            component={DynamicForm}
            options={{
              title: 'Dynamic Form',
              tabBarLabel: 'Dynamic Form'
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </FormProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  textInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  addButton: {
    backgroundColor: '#007AFF',
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  fieldsList: {
    flex: 1,
  },
  fieldItem: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  fieldName: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  removeButton: {
    backgroundColor: '#FF3B30',
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  removeButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  saveButton: {
    backgroundColor: '#34C759',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  formContainer: {
    flex: 1,
  },
  formField: {
    marginBottom: 20,
  },
  fieldLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
  },
  formInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  submitButton: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyStateText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 24,
  },
});

export default App;