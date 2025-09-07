pipeline {
    agent any

    tools {
        maven "Maven_3_9_6"     // use the name you configured in Jenkins for Maven
        nodejs "Node_20"        // use the NodeJS installation name from Jenkins
    }

    stages {
        stage('Checkout Code') {
            steps {
                git branch: 'main',
                    url: 'https://github.com/your-username/jenkinsrepo.git'
            }
        }

        stage('Build Backend') {
            steps {
                dir('SpringBootCustomerProject') {
                    sh 'mvn clean install -DskipTests'
                }
            }
        }

        stage('Build Frontend') {
            steps {
                dir('CUSTOMERAPI-REACT/customer-frontend') {
                    sh 'npm install'
                    sh 'npm run build'
                }
            }
        }

        stage('Package App') {
            steps {
                sh 'echo "Packaging backend + frontend..."'
                // example: copy frontend build into backend resources
                sh 'cp -r CUSTOMERAPI-REACT/customer-frontend/dist/* SpringBootCustomerProject/src/main/resources/static/'
            }
        }

        stage('Deploy') {
            steps {
                dir('SpringBootCustomerProject') {
                    sh 'mvn spring-boot:run'
                }
            }
        }
    }

    post {
        success {
            echo "✅ Build & Deployment Successful!"
        }
        failure {
            echo "❌ Build Failed! Please check errors."
        }
    }
}
