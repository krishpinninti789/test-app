export type Doctor = {
  _id: string;
  doctorPrefix: string;
  doctorName: string;
  doctorSpecialization: string;
  doctorQualification: string[];
  dcName: string;
  dcLocation: string;
  dcCity: string;
  price: number;
  doctorLanguage: string[];
  distance: number;
  DP_DoctorImage: string | null;
  isFavorite: boolean;
};

export type DoctorProps = {
  doctors: Doctor[];
};

export type DoctorProp = {
  doctor: Doctor;
};
