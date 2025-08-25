package web.config;

import java.util.List;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.builders.AuthenticationManagerBuilder;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.SerializationFeature;

import web.filter.JwtRequestFilter;
import web.service.CustomUserDetailsService;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    private final JwtRequestFilter jwtRequestFilter;
    private final CustomUserDetailsService customUserDetailsService;

    public SecurityConfig(JwtRequestFilter jwtRequestFilter, CustomUserDetailsService customUserDetailsService) {
        this.jwtRequestFilter = jwtRequestFilter;
        this.customUserDetailsService = customUserDetailsService;
    }
     @Bean
    public ObjectMapper objectMapper() {
        ObjectMapper mapper = new ObjectMapper();
        mapper.configure(SerializationFeature.FAIL_ON_SELF_REFERENCES, false);
        mapper.configure(SerializationFeature.WRITE_DATES_AS_TIMESTAMPS, false);
        return mapper;
    }

    @Bean
    CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();
        configuration.addAllowedOriginPattern("*");
        configuration.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"));
        configuration.setAllowedHeaders(List.of("Authorization", "Content-Type"));
        configuration.setExposedHeaders(List.of("Authorization"));
        configuration.setAllowCredentials(true);
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration);
        return source;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
            .cors(cors -> cors.configurationSource(corsConfigurationSource()))
            .csrf(csrf -> csrf.disable())
            .authorizeRequests(auth -> auth
                // 1. Auth endpoints - public
                .requestMatchers("/api/auth/**", "/api/auth/login").permitAll()
                
                // 2. Account endpoints - mixed permissions
                .requestMatchers("/api/accounts/register", "/api/accounts/profile/**").permitAll()
                .requestMatchers("/api/accounts/{userId}/addresses").permitAll()
                .requestMatchers("/api/accounts/**").hasRole("ADMIN") // Phải đặt sau các public endpoints
                
                // 3. Products endpoints - CỤ THỂ TRƯỚC, TỔNG QUÁT SAU
                .requestMatchers("/api/products/get/**", "/api/products/search/**", "/api/products/hot").permitAll()
                .requestMatchers("/api/products/images/**").permitAll()
                .requestMatchers(HttpMethod.GET, "/api/products", "/api/products/*").permitAll()
                // Nếu muốn add product public thì bỏ comment dòng dưới
                .requestMatchers(HttpMethod.POST, "/api/products/add").permitAll()
                // Nếu muốn chỉ admin mới add được thì bỏ comment dòng dưới
                // .requestMatchers(HttpMethod.POST, "/api/products/add").hasRole("ADMIN")
                .requestMatchers("/api/products/**").permitAll() // Catch-all cho products còn lại
                
                // 4. Categories endpoints
                .requestMatchers("/api/categories/get/**", "/api/categories/hot-with-products", "/api/categories/hot").permitAll()
                .requestMatchers("/api/categories/**").hasRole("ADMIN")
                
                // 5. Other public endpoints
                .requestMatchers("/api/banners/**", "/api/banners/images/**").permitAll()
                .requestMatchers("/v3/api-docs/**", "/swagger-ui/**", "/swagger-ui.html").permitAll()
                .requestMatchers("/api/ghn/**").permitAll()
                .requestMatchers("/api/statistics/**").permitAll()
                
                // 6. Admin only endpoints
                .requestMatchers("/api/suppliers/**", "/api/brands/**", "/api/stock-receipts/**", "/api/distinctives/**").hasRole("ADMIN")
                
                .anyRequest().authenticated()
            )
            .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS));

        http.addFilterBefore(jwtRequestFilter, UsernamePasswordAuthenticationFilter.class);
        return http.build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
    	return new BCryptPasswordEncoder();
    }

    @Bean
    public AuthenticationManager authenticationManager(HttpSecurity http) throws Exception {
        AuthenticationManagerBuilder authenticationManagerBuilder = 
                http.getSharedObject(AuthenticationManagerBuilder.class);
        authenticationManagerBuilder.userDetailsService(customUserDetailsService)
                .passwordEncoder(passwordEncoder());
        return authenticationManagerBuilder.build();
    }
   
}
